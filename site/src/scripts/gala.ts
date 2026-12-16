// Efectos de sala "Noche de Gala": capa decorativa por encima del sistema de movimiento (scripts/motion.ts).
// Nada de esto esconde ni mueve contenido: si el script no carga, la página queda igual de completa.
//
//   data-dust          polvo dorado en suspensión (canvas) dentro de un fondo decorativo. data-dust="0.5" = mitad de densidad.
//   data-tilt          tarjeta que se inclina hacia el cursor, con un brillo que lo sigue (solo mouse).
//   data-depth         sección cuyo fondo se desplaza apenas con el cursor (--px / --py de -1 a 1; el dibujo es CSS).
//   data-kinetic       bloque que informa su paso por la pantalla (--kx de 0 a 1): banda de texto gigante, telón del cierre.
//   cursor de sala     anillo dorado que sigue al mouse y crece sobre enlaces y videos (se crea solo, solo con mouse).
//
// Con prefers-reduced-motion no se crea nada. En táctil solo corren el polvo (más liviano) y la banda.
export {};

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
const $$ = <T extends HTMLElement = HTMLElement>(sel: string) => Array.from(document.querySelectorAll<T>(sel));

function start() {
  if (reduce.matches) return;
  root.classList.add('gala-on');
  dust();
  kinetic();
  if (fine.matches) { cursor(); tilt(); depth(); goldFill(); }
}

// ---------------------------------------------------------------------------------------------
// Polvo dorado: motas chicas y algunos discos desenfocados que suben despacio, como el aire de una
// sala bajo los focos. Un solo sprite pre-dibujado; se detiene fuera de pantalla, con la pestaña
// oculta y cuando el hero está en pausa (.is-paused).
// ---------------------------------------------------------------------------------------------
function dust() {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 64;
  const sg = sprite.getContext('2d');
  if (!sg) return;
  const grad = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 244, 214, 1)');
  grad.addColorStop(0.25, 'rgba(227, 201, 138, 0.55)');
  grad.addColorStop(1, 'rgba(201, 169, 97, 0)');
  sg.fillStyle = grad;
  sg.fillRect(0, 0, 64, 64);

  $$('[data-dust]').forEach((host) => {
    const canvas = document.createElement('canvas');
    canvas.className = 'dust';
    canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(canvas);
    const g = canvas.getContext('2d');
    if (!g) return;
    const density = parseFloat(host.dataset.dust || '1') || 1;
    const dpr = fine.matches ? Math.min(window.devicePixelRatio || 1, 1.5) : 1;
    type Mote = { x: number; y: number; r: number; vy: number; sway: number; phase: number; a: number; tw: number };
    let motes: Mote[] = [];
    let w = 0, h = 0, raf = 0, visible = false, last = 0, ran = 0;
    // Sin botón de pausa a mano (todo menos el hero), el polvo se mueve menos de 5 s y queda quieto (WCAG 2.2.2).
    const timed = !host.closest('[data-hero]');
    const make = (anywhere: boolean): Mote => {
      const big = Math.random() < 0.14;
      return {
        x: Math.random() * w, y: anywhere ? Math.random() * h : h + 20,
        r: big ? 10 + Math.random() * 22 : 1 + Math.random() * 2.6,
        vy: big ? 4 + Math.random() * 6 : 7 + Math.random() * 16,
        sway: 6 + Math.random() * 18, phase: Math.random() * Math.PI * 2,
        a: big ? 0.05 + Math.random() * 0.08 : 0.25 + Math.random() * 0.5, tw: 0.4 + Math.random() * 1.3,
      };
    };
    const size = () => {
      const r = host.getBoundingClientRect();
      // El lienzo cubre como mucho una pantalla de alto (en celular el hero es mucho más alto).
      w = Math.max(1, r.width); h = Math.max(1, Math.min(r.height, window.innerHeight));
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, (w * h) / 21000) * density * (fine.matches ? 1 : 0.55));
      motes = Array.from({ length: count }, () => make(true));
    };
    const paused = () => !visible || document.hidden || Boolean(host.closest('.is-paused'));
    const frame = (t: number) => {
      raf = 0;
      if (paused()) return;
      if (!fine.matches && t - last < 30) { raf = requestAnimationFrame(frame); return; }
      if (timed && (ran += Math.min(0.25, (t - last) / 1000 || 0.016)) > 4.5) return;
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
      last = t;
      g.clearRect(0, 0, w, h);
      g.globalCompositeOperation = 'lighter';
      for (const m of motes) {
        m.y -= m.vy * dt;
        m.phase += dt * 0.6;
        if (m.y < -40) Object.assign(m, make(false));
        const x = m.x + Math.sin(m.phase) * m.sway;
        g.globalAlpha = m.a * (0.65 + 0.35 * Math.sin(m.phase * m.tw * 3));
        g.drawImage(sprite, x - m.r, m.y - m.r, m.r * 2, m.r * 2);
      }
      raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf && !paused()) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    size();
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }).observe(host);
    document.addEventListener('visibilitychange', kick);
    // El botón de pausa del hero cambia una clase: se vuelve a mirar al hacer clic.
    document.addEventListener('click', () => window.setTimeout(kick, 60));
    let rt = 0;
    window.addEventListener('resize', () => { window.clearTimeout(rt); rt = window.setTimeout(size, 200); }, { passive: true });
  });
}

// ---------------------------------------------------------------------------------------------
// Banda cinética: el script solo informa cuánto de la banda pasó por la pantalla (--kx de 0 a 1).
// Se mueve únicamente mientras se scrollea, así que no necesita control de pausa.
// ---------------------------------------------------------------------------------------------
function kinetic() {
  const bands = $$('[data-kinetic]');
  if (!bands.length) return;
  let raf = 0;
  const update = () => {
    raf = 0;
    const vh = window.innerHeight;
    for (const b of bands) {
      const r = b.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) continue;
      b.style.setProperty('--kx', Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))).toFixed(4));
    }
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(update); };
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask, { passive: true });
  update();
}

// ---------------------------------------------------------------------------------------------
// Cursor de sala: un anillo dorado acompaña al puntero (que sigue visible) con un leve retraso.
// Crece sobre enlaces y botones, y sobre los videos muestra la palabra "Play".
// ---------------------------------------------------------------------------------------------
function cursor() {
  const ring = document.createElement('div');
  ring.className = 'cur';
  ring.setAttribute('aria-hidden', 'true');
  ring.innerHTML = '<span class="cur-ring"></span><span class="cur-label">' + (root.lang.startsWith('es') ? 'Ver' : 'Play') + '</span>';
  document.body.appendChild(ring);
  let x = -100, y = -100, tx = -100, ty = -100, raf = 0, shown = false;
  // Estado del anillo según lo que hay debajo. El disco "Play" solo aparece sobre miniaturas (no sobre enlaces
  // de texto chicos, que quedarían tapados); sobre botones dorados el anillo se oculta para no cruzar el texto.
  const sync = (t: HTMLElement | null) => {
    const lb = t?.closest?.('[data-lightbox]') as HTMLElement | null;
    const video = Boolean(lb && lb.offsetHeight >= 100);
    ring.classList.toggle('is-video', video);
    ring.classList.toggle('is-link', !video && Boolean(t?.closest?.('a, button, summary, select, label, [role="button"]')));
    ring.classList.toggle('is-text', Boolean(t?.closest?.('input, textarea')));
    ring.classList.toggle('is-gold', Boolean(t?.closest?.('.btn:not(.btn--ghost):not(.btn--line), .mbar-wa')));
  };
  const frame = () => {
    raf = 0;
    x += (tx - x) * 0.2; y += (ty - y) * 0.2;
    ring.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    if (Math.abs(tx - x) > 0.2 || Math.abs(ty - y) > 0.2) raf = requestAnimationFrame(frame);
  };
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    tx = e.clientX; ty = e.clientY;
    if (!shown) { shown = true; x = tx; y = ty; ring.classList.add('is-on'); }
    sync(e.target as HTMLElement | null);
    if (!raf) raf = requestAnimationFrame(frame);
  }, { passive: true });
  // Al scrollear con el mouse quieto cambia lo que está debajo: se vuelve a mirar (si no, el disco "Play" queda pegado).
  let sraf = 0;
  window.addEventListener('scroll', () => {
    if (!shown || sraf) return;
    sraf = requestAnimationFrame(() => { sraf = 0; sync(document.elementFromPoint(tx, ty) as HTMLElement | null); });
  }, { passive: true });
  document.addEventListener('pointerdown', () => ring.classList.add('is-down'), { passive: true });
  document.addEventListener('pointerup', () => ring.classList.remove('is-down'), { passive: true });
  root.addEventListener('mouseleave', () => { shown = false; ring.classList.remove('is-on'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Tab') { shown = false; ring.classList.remove('is-on'); } });
}

// ---------------------------------------------------------------------------------------------
// Tarjetas con profundidad: se inclinan hacia el cursor (--rx / --ry en grados) y un brillo lo sigue
// por el borde y la superficie (--gx / --gy en %). El dibujo es CSS.
// ---------------------------------------------------------------------------------------------
function tilt() {
  $$('[data-tilt]').forEach((el) => {
    const max = parseFloat(el.dataset.tilt || '') || 3.5;
    let raf = 0, ev: PointerEvent | null = null;
    const apply = () => {
      raf = 0;
      if (!ev) return;
      const r = el.getBoundingClientRect();
      const px = (ev.clientX - r.left) / r.width, py = (ev.clientY - r.top) / r.height;
      el.style.setProperty('--ry', `${((px - 0.5) * 2 * max).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${((0.5 - py) * 2 * max).toFixed(2)}deg`);
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    };
    el.addEventListener('pointermove', (e) => { ev = e; el.classList.add('is-tilting'); if (!raf) raf = requestAnimationFrame(apply); }, { passive: true });
    el.addEventListener('pointerleave', () => { ev = null; el.classList.remove('is-tilting'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); }, { passive: true });
  });
}

// Profundidad del hero: el fondo se corre unos píxeles en contra del cursor.
// Banda cinética: las letras en filete se llenan de oro donde pasa el cursor (--gx / --gy en px de la fila).
function goldFill() {
  $$('[data-kinetic] .krow--a').forEach((row) => {
    const band = row.closest<HTMLElement>('[data-kinetic]');
    if (!band) return;
    let ev: PointerEvent | null = null, raf = 0;
    const apply = () => {
      raf = 0;
      if (!ev) return;
      const r = row.getBoundingClientRect();
      row.style.setProperty('--gx', `${Math.round(ev.clientX - r.left)}px`);
      row.style.setProperty('--gy', `${Math.round(ev.clientY - r.top)}px`);
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(apply); };
    band.addEventListener('pointermove', (e) => { ev = e; ask(); }, { passive: true });
    band.addEventListener('pointerleave', () => { ev = null; row.style.setProperty('--gx', '-999px'); row.style.setProperty('--gy', '-999px'); }, { passive: true });
    window.addEventListener('scroll', () => { if (ev) ask(); }, { passive: true });
  });
}

function depth() {
  $$('[data-depth]').forEach((el) => {
    let raf = 0, ev: PointerEvent | null = null;
    const apply = () => {
      raf = 0;
      if (!ev) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--px', (((ev.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
      el.style.setProperty('--py', (((ev.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
    };
    el.addEventListener('pointermove', (e) => { ev = e; if (!raf) raf = requestAnimationFrame(apply); }, { passive: true });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--px', '0'); el.style.setProperty('--py', '0'); }, { passive: true });
  });
}

try { start(); } catch (e) { root.classList.remove('gala-on'); console.warn('[gala] desactivado:', e); }
