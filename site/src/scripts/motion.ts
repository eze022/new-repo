// Sistema de movimiento "Noche de Gala". Se carga una sola vez desde layouts/Base.astro como módulo diferido.
//
// Reglas de la casa:
//  - Mejora progresiva estricta: el HTML llega visible y ningún estado oculto vive en el CSS. Los estados de
//    partida los pone este script (estilos en línea de GSAP) y solo en elementos que todavía no se vieron;
//    si el script no carga, tarda o falla, la página queda completa y quieta.
//  - gsap.matchMedia separa escritorio (mouse + pantalla ancha), táctil y movimiento reducido. Con
//    prefers-reduced-motion no se crea nada. En táctil no hay pin, ni scroll suave, ni efectos de cursor.
//  - Solo se animan transform, opacity, clip-path y variables CSS.
//  - Todo es declarativo: las páginas piden movimiento con clases y atributos data-*, sin JS propio.
//
// Atributos y clases (ver los ejemplos en cada función):
//   .reveal · data-reveal="rise|fade|scale|left|right|mask|mask-up|mask-x" · data-delay="0.2"
//   data-stagger="0.08" (hijos en cascada) · .section-head / data-head (bajada + titular por líneas + texto)
//   data-split="lines|words|chars" · data-scrub-text · data-count · data-parallax="12" · data-scrub-rise
//   data-draw (+ data-draw-step): trazo que se dibuja con el scroll
//   data-magnetic · data-spotlight (+ .stage-light) · data-pin-grow · data-pin-x (+ data-pin-track)
//   .scroll-progress (filete de avance bajo el header)
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import type Lenis from 'lenis';

type Cleanup = () => void;
type Api = { ready: boolean; desktop: boolean; lenis: Lenis | null; refresh: () => void; scrollTo: (target: string | number | HTMLElement) => void };

const root = document.documentElement;
const EASE = 'expo.out';
const $$ = <T extends HTMLElement = HTMLElement>(sel: string, scope: ParentNode = document) => Array.from(scope.querySelectorAll<T>(sel));
const num = (v: string | undefined | null, fallback: number) => { const n = parseFloat(v ?? ''); return Number.isFinite(n) ? n : fallback; };

const api: Api = {
  ready: false, desktop: false, lenis: null,
  refresh: () => ScrollTrigger.refresh(),
  scrollTo: (target) => {
    if (api.lenis) { api.lenis.scrollTo(target); return; }
    if (typeof target === 'number') window.scrollTo({ top: target });
    else (typeof target === 'string' ? document.querySelector(target) : target)?.scrollIntoView();
  },
};
(window as unknown as { lrdMotion: Api }).lrdMotion = api;

let mm: gsap.MatchMedia | undefined;
let failed = false;

// Si algo se rompe, se deshace todo y la página queda como sin JS.
function fail(err: unknown) {
  if (failed) return;
  failed = true;
  try { mm?.revert(); } catch { /* nada */ }
  try { ScrollTrigger.getAll().forEach((t) => t.kill()); gsap.globalTimeline.clear(); } catch { /* nada */ }
  root.classList.remove('motion-on', 'motion-desktop', 'lenis', 'lenis-smooth', 'lenis-stopped', 'lenis-scrolling');
  api.ready = false;
  console.warn('[motion] desactivado:', err);
}
const safe = <A extends unknown[]>(fn: (...a: A) => void) => (...a: A) => { if (failed) return; try { fn(...a); } catch (e) { fail(e); } };

function setup(ctx: gsap.Context) {
  const c = ctx.conditions as Record<string, boolean>;
  if (!c.motion || failed) return;
  const desktop = c.fine && c.wide;
  const cleanups: Cleanup[] = [];
  const on = <K extends keyof HTMLElementEventMap>(el: EventTarget, type: K | string, fn: (e: never) => void, opts?: AddEventListenerOptions) => {
    el.addEventListener(type, fn as EventListener, opts);
    cleanups.push(() => el.removeEventListener(type, fn as EventListener, opts));
  };
  let alive = true;
  cleanups.push(() => { alive = false; });

  // Lo que ya se pintó en pantalla no se vuelve a esconder (sería un parpadeo). Si el script llegó antes
  // del primer pintado, también se anima lo que está a la vista.
  const painted = (() => { try { return performance.getEntriesByType('paint').some((e) => e.name === 'first-contentful-paint'); } catch { return true; } })();
  const seen = (el: Element) => painted && el.getBoundingClientRect().top < window.innerHeight;

  // Reveals pendientes: al llegar al final de la página se disparan todos (un bloque pegado al pie
  // puede no alcanzar nunca su punto de entrada). Lo que ya está en el área visible no espera al scroll.
  const pending = new Set<() => void>();
  const flushAll = () => { [...pending].forEach((run) => run()); pending.clear(); };
  const once = (trigger: Element, start: string, play: () => void) => {
    const run = safe(() => { if (!pending.delete(run)) return; play(); });
    pending.add(run);
    if (trigger.getBoundingClientRect().top < window.innerHeight) requestAnimationFrame(run);
    else ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
  };
  const taken = new WeakSet<Element>();
  const calm = (els: Element[]) => els.forEach((el) => { if (/all|transform|opacity|translate/.test(getComputedStyle(el).transitionProperty)) (el as HTMLElement).style.transition = 'none'; });

  root.classList.add('motion-on');
  root.classList.toggle('motion-desktop', desktop);
  cleanups.push(() => root.classList.remove('motion-on', 'motion-desktop'));

  // ---------------------------------------------------------------------------------------------
  // Titulares por líneas enmascaradas (SplitText). SplitText deja el aria-label con la frase completa
  // en el titular y aria-hidden en las partes; al terminar se devuelve el HTML original.
  //   <h2 data-split>Así se vive el show.</h2>        líneas (por defecto)
  //   <h2 data-split="words">…</h2> · <p data-split="chars">…</p>
  // Se vuelve a partir solo si cambian las fuentes o el ancho antes de animarse (autoSplit).
  // ---------------------------------------------------------------------------------------------
  type Parts = { eyebrow?: HTMLElement | null; title?: HTMLElement | null; rest?: HTMLElement[] };
  function entrance(trigger: HTMLElement, parts: Parts, start = 'top 86%') {
    const { eyebrow, title, rest = [] } = parts;
    let played = false;
    let split: SplitText | undefined;
    const others = [eyebrow, ...rest].filter(Boolean) as HTMLElement[];
    const mode = (title?.dataset.split || 'lines') as 'lines' | 'words' | 'chars';
    const build = (pieces: Element[]) => {
      const tl = gsap.timeline({ paused: !played, defaults: { ease: EASE }, onComplete: () => { split?.revert(); if (others.length) gsap.set(others, { clearProps: 'opacity,transform,transition' }); eyebrow?.style.removeProperty('--ey'); } });
      if (eyebrow) tl.fromTo(eyebrow, { opacity: 0, x: -18, '--ey': 0 }, { opacity: 1, x: 0, '--ey': 1, duration: 1 }, 0);
      if (pieces.length) tl.from(pieces, { yPercent: 110, duration: mode === 'lines' ? 1.2 : 1, stagger: mode === 'lines' ? 0.1 : mode === 'words' ? 0.045 : 0.018 }, eyebrow ? 0.1 : 0);
      if (rest.length) tl.from(rest, { opacity: 0, y: 26, duration: 1.1, stagger: 0.09 }, pieces.length ? 0.32 : 0.1);
      return tl;
    };
    let tl: gsap.core.Timeline | undefined;
    if (title) {
      split = SplitText.create(title, {
        type: mode === 'lines' ? 'lines' : mode === 'words' ? 'words' : 'words,chars',
        // aria-label solo donde ARIA lo permite (titulares); en párrafos y citas el texto partido se lee tal cual.
        aria: /^H[1-6]$/.test(title.tagName) ? 'auto' : 'none',
        mask: mode, autoSplit: mode === 'lines', linesClass: 'split-line', wordsClass: 'split-word', charsClass: 'split-char',
        onSplit: (self: SplitText) => (tl = build(self[mode])),
      });
    } else tl = build([]);
    once(trigger, start, () => { played = true; tl?.play(); });
  }

  // Patrón de encabezado de sección: bajada (.eyebrow) → titular por líneas → resto en cascada.
  //   <div class="section-head"><p class="eyebrow">Videos</p><h2>Así se vive el show.</h2><p>…</p></div>
  //   <div data-head>…</div> para el mismo efecto en otro contenedor.
  $$('.section-head, [data-head]').forEach((el) => {
    taken.add(el);
    const eyebrow = el.querySelector<HTMLElement>('.eyebrow');
    const title = el.querySelector<HTMLElement>('h1, h2, h3, [data-split]');
    [eyebrow, title].forEach((x) => x && taken.add(x));
    if (seen(el)) return;
    const rest = Array.from(el.children).filter((ch) => ch !== eyebrow && ch !== title && !(title && ch.contains(title)) && !(eyebrow && ch.contains(eyebrow))) as HTMLElement[];
    rest.forEach((x) => taken.add(x));
    calm(rest);
    entrance(el, { eyebrow, title, rest });
  });
  $$('[data-split]').forEach((el) => {
    if (taken.has(el)) return;
    taken.add(el);
    if (!seen(el)) entrance(el, { title: el }, 'top 88%');
  });

  // ---------------------------------------------------------------------------------------------
  // Aparición al scrollear.
  //   <div class="reveal">…</div>                      sube y aparece (igual que data-reveal="rise")
  //   <figure data-reveal="mask">…</figure>            se descubre con clip-path (mask · mask-up · mask-x)
  //   <div data-reveal="scale" data-delay="0.15">…</div>
  // Los que entran juntos (una fila de tarjetas) salen en cascada solos.
  // ---------------------------------------------------------------------------------------------
  const FROM: Record<string, gsap.TweenVars> = {
    rise: { opacity: 0, y: 36 },
    fade: { opacity: 0 },
    scale: { opacity: 0, scale: 0.94 },
    left: { opacity: 0, x: -44 },
    right: { opacity: 0, x: 44 },
    mask: { clipPath: 'inset(0% 0% 100% 0%)' },
    'mask-up': { clipPath: 'inset(100% 0% 0% 0%)' },
    'mask-x': { clipPath: 'inset(0% 100% 0% 0%)' },
  };
  const toVars = (variant: string): gsap.TweenVars => {
    const from = FROM[variant];
    const to: gsap.TweenVars = { duration: from.clipPath ? 1.3 : 1.1, ease: from.clipPath ? 'expo.inOut' : EASE, clearProps: 'opacity,transform,clipPath,transition' };
    if ('opacity' in from) to.opacity = 1;
    if ('x' in from) to.x = 0;
    if ('y' in from) to.y = 0;
    if ('scale' in from) to.scale = 1;
    if (from.clipPath) to.clipPath = 'inset(0% 0% 0% 0%)';
    return to;
  };
  const variantOf = (el: HTMLElement, fallback = 'rise') => (el.dataset.reveal && FROM[el.dataset.reveal] ? el.dataset.reveal : fallback);
  const show = (els: HTMLElement[], variant: string, each: number) => {
    gsap.to(els, { ...toVars(variant), stagger: (i: number, el: HTMLElement) => i * each + num(el.dataset.delay, 0), overwrite: true });
    // La imagen de adentro se acomoda mientras se abre la máscara.
    if (FROM[variant].clipPath) els.forEach((el) => { const media = el.querySelector('img, video'); if (media) gsap.from(media, { scale: 1.14, duration: 1.6, ease: EASE, clearProps: 'transform' }); });
  };

  // Grupos en cascada: los hijos directos entran uno tras otro cuando el contenedor llega.
  //   <ul data-stagger>…</ul> · <div class="grid" data-stagger="0.12" data-reveal="scale">…</div>
  $$('[data-stagger]').forEach((group) => {
    const kids = (Array.from(group.children) as HTMLElement[]).filter((k) => !taken.has(k));
    kids.forEach((k) => taken.add(k));
    taken.add(group);
    if (!kids.length || seen(group)) return;
    const variant = variantOf(group);
    calm(kids);
    gsap.set(kids, FROM[variant]);
    once(group, 'top 86%', () => show(kids, variant, num(group.dataset.stagger, 0.09)));
  });

  const groups = new Map<string, HTMLElement[]>();
  $$('.reveal, [data-reveal]').forEach((el) => {
    if (taken.has(el)) return;
    taken.add(el);
    if (seen(el)) return;
    const v = variantOf(el);
    groups.set(v, [...(groups.get(v) || []), el]);
  });
  groups.forEach((els, variant) => {
    calm(els);
    gsap.set(els, FROM[variant]);
    const left = new Set(els);
    const play = safe((batch: Element[]) => { const fresh = (batch as HTMLElement[]).filter((el) => left.delete(el)); if (fresh.length) show(fresh, variant, 0.09); });
    pending.add(() => play([...left]));
    const now = els.filter((el) => el.getBoundingClientRect().top < window.innerHeight);
    if (now.length) requestAnimationFrame(() => play(now));
    const later = els.filter((el) => !now.includes(el));
    if (later.length) ScrollTrigger.batch(later, { start: 'top 90%', once: true, interval: 0.12, onEnter: play });
  });

  // ---------------------------------------------------------------------------------------------
  // Manifiesto que se enciende palabra por palabra (opacidad 0,2 → 1 atada al scroll).
  //   <p class="manifesto" data-scrub-text>Texto largo…</p>
  //   Opcionales: data-start="top 80%" data-end="bottom 55%" · data-scrub-from="0.45" (opacidad de partida;
  //   desde 0,45 el texto sin encender ya cumple contraste AA de texto grande sobre el fondo del sitio)
  // Accesible: aria-label con la frase completa, copia .sr-only y la capa partida con aria-hidden.
  // ---------------------------------------------------------------------------------------------
  $$('[data-scrub-text]').forEach((el) => {
    const label = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!label) return;
    const visual = document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');
    visual.append(...Array.from(el.childNodes));
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = label;
    el.append(sr, visual);
    const split = SplitText.create(visual, { type: 'words', aria: 'none', wordsClass: 'scrub-word' });
    gsap.fromTo(split.words, { opacity: gsap.utils.clamp(0.1, 0.9, num(el.dataset.scrubFrom, 0.2)) }, {
      opacity: 1, ease: 'none', stagger: 0.12,
      scrollTrigger: { trigger: el, start: el.dataset.start || 'top 78%', end: el.dataset.end || 'bottom 55%', scrub: desktop ? 0.5 : true },
    });
    cleanups.push(() => {
      split.revert();
      el.replaceChildren(...Array.from(visual.childNodes));
    });
  });

  // ---------------------------------------------------------------------------------------------
  // Números que cuentan al entrar. El número final ya está en el HTML (sin JS se lee bien).
  //   <span data-count>25</span> · <strong data-count data-count-from="1994">2026</strong> · "+25", "1.200"
  //   Opcional: data-count-duration="2"
  // ---------------------------------------------------------------------------------------------
  $$('[data-count]').forEach((el) => {
    const text = (el.textContent || '').trim();
    const m = text.match(/^(\D*)(\d[\d.,\s]*\d|\d)(.*)$/s);
    if (!m || seen(el)) return;
    const [, pre, body, post] = m;
    const end = parseInt(body.replace(/\D/g, ''), 10);
    const sep = body.match(/[.,\s]/)?.[0] || '';
    const fmt = (n: number) => pre + (sep ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep) : String(n)) + post;
    const state = { v: num(el.dataset.countFrom, 0) };
    const width = el.getBoundingClientRect().width;
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = text;
    const visual = document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');
    // Ancho fijo del número final: mientras cuenta no empuja a los vecinos.
    visual.style.cssText = `display:inline-block;width:${width.toFixed(2)}px;white-space:nowrap;font-variant-numeric:lining-nums tabular-nums`;
    visual.textContent = fmt(state.v);
    el.replaceChildren(sr, visual);
    const restore = () => { if (visual.isConnected) el.textContent = text; };
    cleanups.push(restore);
    once(el, 'top 94%', () => {
      gsap.to(state, { v: end, duration: num(el.dataset.countDuration, 1.8), ease: 'power2.out', snap: { v: 1 }, onUpdate: () => { visual.textContent = fmt(state.v); }, onComplete: restore });
    });
  });

  // ---------------------------------------------------------------------------------------------
  // Nombre gigante que sube desde una máscara (pie de página).
  //   <p class="footer-giant" data-scrub-rise><span>LUIS RUBÉN DANIELE</span></p>
  // Escritorio: atado al scroll hasta el final del bloque. Táctil: una sola vez al entrar.
  // ---------------------------------------------------------------------------------------------
  $$('[data-scrub-rise]').forEach((el) => {
    const inner = el.firstElementChild as HTMLElement | null;
    if (!inner) return;
    if (desktop) {
      gsap.fromTo(inner, { yPercent: 100 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: 0.4 } });
    } else if (!seen(el)) {
      gsap.set(inner, { yPercent: 100 });
      once(el, 'top 96%', () => gsap.to(inner, { yPercent: 0, duration: 1.5, ease: EASE, clearProps: 'transform' }));
    }
  });

  // ---------------------------------------------------------------------------------------------
  // Trazo que se dibuja con el scroll (línea de tiempo). El script pone .is-drawing, mueve --p de 0 a 1
  // mientras el bloque cruza la pantalla y marca con .is-lit cada [data-draw-step] que el trazo ya alcanzó.
  //   <ol class="timeline" data-draw>…<li data-draw-step>…</li>…</ol>
  //   Opcionales: data-start="top 62%" data-end="bottom 62%"
  // El dibujo es CSS: sin .is-drawing (sin JS, movimiento reducido) la línea está completa y todo encendido.
  // Corre también en táctil: es una variable CSS por cuadro, sin pin.
  // ---------------------------------------------------------------------------------------------
  $$('[data-draw]').forEach((el) => {
    const steps = $$('[data-draw-step]', el);
    let lit = -1;
    const paint = (p: number) => {
      el.style.setProperty('--p', p.toFixed(4));
      const box = el.getBoundingClientRect();
      const y = box.top + p * box.height;
      let n = 0;
      steps.forEach((s) => { const r = s.getBoundingClientRect(); if (r.top + r.height / 2 <= y + 1) n++; });
      if (n === lit) return;
      lit = n;
      steps.forEach((s, i) => s.classList.toggle('is-lit', i < n));
    };
    el.classList.add('is-drawing');
    paint(0);
    ScrollTrigger.create({ trigger: el, start: el.dataset.start || 'top 62%', end: el.dataset.end || 'bottom 62%', scrub: true, onUpdate: (self) => paint(self.progress), onRefresh: (self) => paint(self.progress) });
    cleanups.push(() => { el.classList.remove('is-drawing'); el.style.removeProperty('--p'); steps.forEach((s) => s.classList.remove('is-lit')); });
  });

  // ---------------------------------------------------------------------------------------------
  // Filete dorado de avance de lectura bajo el header.  <span class="scroll-progress"><i></i></span>
  // ---------------------------------------------------------------------------------------------
  $$('.scroll-progress > i').forEach((bar) => {
    gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  });

  // Al tocar el final de la página no queda nada escondido.
  const atEnd = safe(() => { if (pending.size && window.scrollY >= ScrollTrigger.maxScroll(window) - 24) flushAll(); });
  ScrollTrigger.addEventListener('refresh', atEnd);
  ScrollTrigger.addEventListener('scrollEnd', atEnd);
  cleanups.push(() => { ScrollTrigger.removeEventListener('refresh', atEnd); ScrollTrigger.removeEventListener('scrollEnd', atEnd); });

  if (desktop) {
    // -------------------------------------------------------------------------------------------
    // Parallax / deriva de piezas decorativas, atado al scroll (solo escritorio).
    //   <img data-parallax="12">   se desplaza ±12 % de su alto mientras cruza la pantalla
    //   <figure data-parallax="8" data-parallax-x="-6" data-parallax-rotate="4" data-parallax-scale="1.12">
    // Lo que ya está en la primera pantalla arranca desde su lugar (no salta al cargar) y solo se aleja.
    // -------------------------------------------------------------------------------------------
    $$('[data-parallax]').forEach((el) => {
      const y = num(el.dataset.parallax, 10), x = num(el.dataset.parallaxX, 0), r = num(el.dataset.parallaxRotate, 0), s = num(el.dataset.parallaxScale, 1);
      const first = el.getBoundingClientRect().top + window.scrollY < window.innerHeight;
      if (first) gsap.fromTo(el, { yPercent: 0, xPercent: 0, rotate: 0 }, { yPercent: -2 * y, xPercent: -2 * x, rotate: 2 * r, ease: 'none', scrollTrigger: { trigger: el, start: 0, end: 'bottom top', scrub: 0.6 } });
      else gsap.fromTo(el, { yPercent: y, xPercent: x, rotate: -r, scale: s }, { yPercent: -y, xPercent: -x, rotate: r, scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });

    // -------------------------------------------------------------------------------------------
    // Botones magnéticos: se acercan unos píxeles al cursor. Automático en los CTA dorados grandes
    // y el del header; cualquier otro con data-magnetic (data-magnetic="0.4" cambia la fuerza,
    // data-magnetic="off" lo apaga). El "lift" del hover usa la propiedad translate y no se pisa.
    // -------------------------------------------------------------------------------------------
    $$('[data-magnetic], .btn--lg:not(.btn--ghost), .header-cta').forEach((el) => {
      if (el.dataset.magnetic === 'off') return;
      const k = num(el.dataset.magnetic, 0.28);
      const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
      const clamp = gsap.utils.clamp(-12, 12);
      on(el, 'pointermove', (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo(clamp((e.clientX - (r.left + r.width / 2)) * k));
        yTo(clamp((e.clientY - (r.top + r.height / 2)) * k) - 2); // -2: el "lift" del hover, que GSAP anula al tomar el transform
      }, { passive: true });
      on(el, 'pointerleave', () => { xTo(0); yTo(0); }, { passive: true });
      cleanups.push(() => gsap.set(el, { clearProps: 'transform' }));
    });

    // -------------------------------------------------------------------------------------------
    // Luz de escenario: un foco tenue sigue al cursor dentro de la sección que lo pide.
    //   <section data-spotlight><span class="stage-light" aria-hidden="true"></span>…</section>
    //   data-spotlight="70 36" fija la posición de reposo (en %). Si falta la capa .stage-light se crea.
    // El script solo mueve --mx / --my (en %); el dibujo del foco es CSS (.stage-light en global.css).
    // -------------------------------------------------------------------------------------------
    $$('[data-spotlight]').forEach((el) => {
      let layer = el.querySelector<HTMLElement>('.stage-light, .spot');
      if (!layer) {
        layer = document.createElement('span');
        layer.className = 'stage-light';
        layer.setAttribute('aria-hidden', 'true');
        el.prepend(layer);
        const made = layer;
        cleanups.push(() => made.remove());
      }
      const target = layer;
      const [x0, y0] = (el.dataset.spotlight || '').split(/[\s,]+/).map((n) => parseFloat(n));
      const pos = { x: Number.isFinite(x0) ? x0 : 50, y: Number.isFinite(y0) ? y0 : 24 };
      const apply = () => { target.style.setProperty('--mx', `${pos.x.toFixed(2)}%`); target.style.setProperty('--my', `${pos.y.toFixed(2)}%`); };
      const xTo = gsap.quickTo(pos, 'x', { duration: 0.9, ease: 'power3.out', onUpdate: apply });
      const yTo = gsap.quickTo(pos, 'y', { duration: 0.9, ease: 'power3.out', onUpdate: apply });
      on(el, 'pointermove', (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo(((e.clientX - r.left) / r.width) * 100);
        yTo(((e.clientY - r.top) / r.height) * 100);
      }, { passive: true });
      cleanups.push(() => { target.style.removeProperty('--mx'); target.style.removeProperty('--my'); });
    });
  }

  // Al encender o apagar los tramos fijos cambia el alto de la página (varios miles de píxeles): se conserva
  // en pantalla la sección que se estaba mirando, para que el visitante no aparezca en otra parte.
  const keepPlace = (fn: () => void) => {
    const mid = window.innerHeight / 2;
    const el = window.scrollY > 0 ? $$('main > *').find((sct) => { const r = sct.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; }) : undefined;
    const top = el?.getBoundingClientRect().top ?? 0;
    fn();
    if (!el) return;
    const fix = () => { const d = el.getBoundingClientRect().top - top; if (Math.abs(d) > 1) window.scrollTo({ top: window.scrollY + d, behavior: 'instant' as ScrollBehavior }); };
    fix();
    // ScrollTrigger repone la posición anterior al revertir y al recalcular: se corrige otra vez cuando termina.
    requestAnimationFrame(() => requestAnimationFrame(fix));
    window.setTimeout(fix, 260);
  };

  if (desktop && c.tall) keepPlace(() => {
    // -------------------------------------------------------------------------------------------
    // Sección fija cuyo medio crece de tarjeta a pantalla completa (video destacado).
    //   <section class="pin-grow" data-pin-grow>
    //     <div class="pin-grow-stage">
    //       <div class="pin-grow-media">…póster / fachada…</div>
    //       <div class="pin-grow-copy">…<h2 data-grow-out>…</h2> <p data-grow-in>…</p></div>
    //     </div>
    //   </section>
    // El script pone .is-pinned (el "pin" es position: sticky, sin pin-spacer) y mueve --p de 0 a 1.
    // Toda la geometría es CSS y se ajusta con --grow-x / --grow-y / --grow-r / --pin-len.
    // data-pin-hold="0.25": tramo final del recorrido con el medio ya a pantalla completa.
    // -------------------------------------------------------------------------------------------
    $$('[data-pin-grow]').forEach((sec) => {
      sec.classList.add('is-pinned');
      cleanups.push(() => { sec.classList.remove('is-pinned'); sec.style.removeProperty('--p'); });
      const hold = gsap.utils.clamp(0, 0.8, num(sec.dataset.pinHold, 0.25));
      gsap.fromTo(sec, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${Math.max(1, (sec.offsetHeight - window.innerHeight) * (1 - hold))}`, scrub: true, invalidateOnRefresh: true } });
    });

    // -------------------------------------------------------------------------------------------
    // Tira horizontal fija: la sección queda quieta y la pista se mueve en X con el scroll vertical.
    //   <section class="pin-x" data-pin-x aria-label="Repertorio">
    //     <div class="pin-x-stage">
    //       <div class="container">…titular…</div>
    //       <ul class="pin-x-track" data-pin-track tabindex="0">…<li>…</li>…</ul>
    //     </div>
    //   </section>
    // Sin JS, en táctil y con movimiento reducido la pista es un carrusel nativo (overflow-x + scroll-snap,
    // operable con teclado gracias a tabindex="0"). El script también deja --p (0 a 1) en la sección.
    // data-pin-speed="1.5": píxeles horizontales por cada píxel de scroll (acorta el recorrido de tiras largas).
    // -------------------------------------------------------------------------------------------
    $$('[data-pin-x]').forEach((sec) => {
      const track = sec.querySelector<HTMLElement>('[data-pin-track]');
      if (!track) return;
      const tab = track.getAttribute('tabindex');
      sec.classList.add('is-pinned');
      track.removeAttribute('tabindex');
      const dist = () => Math.max(0, track.scrollWidth - track.clientWidth);
      const speed = gsap.utils.clamp(0.5, 4, num(sec.dataset.pinSpeed, 1));
      // Descanso al final: la última parte del tramo fijo queda quieta (data-pin-hold, 12% por defecto).
      const hold = gsap.utils.clamp(0, 0.5, num(sec.dataset.pinHold, 0.12));
      const size = () => sec.style.setProperty('--pin-x-dist', `${Math.round(dist() / speed / (1 - hold))}px`);
      size();
      ScrollTrigger.addEventListener('refreshInit', size);
      const tween = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${Math.max(1, Math.round(dist() / speed))}`, scrub: true, invalidateOnRefresh: true, onUpdate: (self) => sec.style.setProperty('--p', self.progress.toFixed(4)) } });
      // Teclado: al enfocar algo de la pista, la página se mueve hasta dejarlo a la vista.
      on(track, 'focusin', (e: FocusEvent) => {
        const st = tween.scrollTrigger, item = e.target as HTMLElement, d = dist();
        if (!st || !d || item === track) return;
        (track.parentElement as HTMLElement).scrollLeft = 0;
        const left = item.getBoundingClientRect().left - track.getBoundingClientRect().left;
        const p = gsap.utils.clamp(0, 1, (left - window.innerWidth * 0.2) / d);
        // Sin animación: si el salto fuera suave, el Tab siguiente (ya fuera de la tira) quedaría fuera de pantalla.
        const y = st.start + (st.end - st.start) * p;
        if (api.lenis) api.lenis.scrollTo(y, { immediate: true }); else window.scrollTo({ top: y });
      });
      cleanups.push(() => {
        ScrollTrigger.removeEventListener('refreshInit', size);
        sec.classList.remove('is-pinned');
        sec.style.removeProperty('--pin-x-dist');
        sec.style.removeProperty('--p');
        if (tab !== null) track.setAttribute('tabindex', tab);
      });
    });
  });

  // -----------------------------------------------------------------------------------------------
  // Scroll suave (Lenis) solo en escritorio, sincronizado con ScrollTrigger por el ticker de GSAP.
  // Se detiene con el menú o un <dialog> abiertos; los enlaces #ancla respetan scroll-padding;
  // teclado y barra de scroll siguen siendo nativos. data-lenis-prevent deja scrollear una caja interna.
  // -----------------------------------------------------------------------------------------------
  if (desktop) {
    // Si Lenis arranca en medio de un scroll nativo suave (un clic en un enlace #ancla antes de que cargue),
    // lo corta a mitad de camino: se espera a que la página esté quieta.
    let lastScroll = 0;
    on(window, 'scroll', () => { lastScroll = performance.now(); }, { passive: true });
    const quiet = () => new Promise<void>((done) => { const check = () => { if (!alive || performance.now() - lastScroll > 180) done(); else setTimeout(check, 90); }; check(); });
    import('lenis').then(async (mod) => { await quiet(); return mod; }).then(safe(({ default: LenisClass }) => {
      if (!alive) return;
      const lenis = new LenisClass({ lerp: 0.115, wheelMultiplier: 1, anchors: true, autoRaf: false });
      api.lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      const sync = () => { if (root.classList.contains('menu-open') || document.querySelector('dialog[open]')) lenis.stop(); else lenis.start(); };
      const mo = new MutationObserver(sync);
      mo.observe(root, { attributes: true, attributeFilter: ['class'] });
      $$('dialog').forEach((d) => mo.observe(d, { attributes: true, attributeFilter: ['open'] }));
      sync();
      cleanups.push(() => { mo.disconnect(); gsap.ticker.remove(raf); gsap.ticker.lagSmoothing(500, 33); lenis.destroy(); api.lenis = null; });
    })).catch(() => { /* sin Lenis el scroll es el nativo */ });
  }

  api.desktop = desktop;
  return () => keepPlace(() => { cleanups.reverse().forEach((fn) => { try { fn(); } catch { /* nada */ } }); });
}

function init() {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
  mm = gsap.matchMedia();
  mm.add({ motion: '(prefers-reduced-motion: no-preference)', fine: '(hover: hover) and (pointer: fine)', wide: '(min-width: 1024px)', tall: '(min-height: 600px)' }, (ctx) => {
    try { return setup(ctx); } catch (e) { fail(e); }
  });
  if (failed) return;
  // La altura de la página cambia cuando terminan de cargar las fuentes, se abre una pregunta frecuente
  // o llega contenido tardío: se recalculan los puntos de disparo.
  let t = 0;
  const refresh = () => { clearTimeout(t); t = window.setTimeout(() => { if (!failed) ScrollTrigger.refresh(); }, 120); };
  document.fonts?.ready.then(refresh).catch(() => {});
  document.addEventListener('toggle', refresh, true);
  if ('ResizeObserver' in window) {
    let h = document.body.offsetHeight;
    new ResizeObserver(() => { const now = document.body.offsetHeight; if (Math.abs(now - h) > 1) { h = now; refresh(); } }).observe(document.body);
  }
  // Para imprimir, todo visible.
  window.addEventListener('beforeprint', () => { try { mm?.revert(); } catch { /* nada */ } });
  api.ready = true;
  document.dispatchEvent(new CustomEvent('lrd:motion-ready'));
}

try { init(); } catch (e) { fail(e); }
