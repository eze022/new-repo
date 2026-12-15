# Referencias de diseño premium

Investigación del 15 de diciembre de 2026. Se visitaron y capturaron más de 60 sitios reales; dos jurados independientes puntuaron 32 finalistas. Este documento resume las 8 referencias elegidas y la dirección recomendada para la versión 2 del sitio.

## Dirección recomendada: Noche de Gala

Cine oscuro y cálido con tipografía gigante y un solo dorado: el lujo sale de la escala de la letra, la luz y el movimiento, no de fotos que todavía no tenemos. El hero pasa de "texto + tarjetita de YouTube" (v1) a un loop de video propio a pantalla completa, oscurecido y con grado ámbar, con el titular en Cormorant itálica enorme que entra línea por línea y el nombre de borde a borde (David Cata + Steve Lukather + Jacob & Co). Abajo, pocas secciones pero con peso: cifras gigantes con numerales dorados, un manifiesto que se enciende palabra por palabra, el video que crece de tarjeta a pantalla completa y un repertorio horizontal. El embudo de consulta se copia del mejor vendedor del set (The Rat Pack Is Back) pero con WhatsApp: CTA dorado fijo en el header, mini-consulta de fecha, prueba pegada al botón, "cómo funciona" en 3 pasos y FAQ directa. Se mantiene la paleta y las fuentes del v1 (negro #0b0b0f, champagne #c9a961, Cormorant + Inter), pero Cormorant más fina y mucho más grande, el dorado reservado a etiquetas, filetes, numerales y el CTA, y el verde WhatsApp solo en el ícono. Todo el movimiento es mejora progresiva: sin JS o con prefers-reduced-motion la página se ve completa y estática, y en mobile se apagan pins y cursor.

## Las 8 referencias

### 1. David Cata - Music

- **Sitio:** https://davidcata.com/en/musica/
- **Rol:** artista / estrella
- **Puntaje:** 8.4/10 (premium 9 · wow 7 · moderno 9 · conversión 8 · aplica 9)
- **Qué tomar:** Lo que vi: fondo marrón casi negro, clip de película tenue como hero, titular en serif itálica crema enorme, dorado ámbar solo en etiquetas versalitas y botón sólido, el mismo botón en el header fijo y en el hero, chips para escuchar temas sin salir, y un footer que arranca con 'Shall we talk about music? He replies himself'. Tomar: la escala del titular itálico, el grado cálido sobre video, el CTA dorado repetido en header y hero (el nuestro: WhatsApp), chips 'Escuchar' con clips del show, y el footer personal ('¿Hablamos de tu evento? Responde Luis personalmente').
- **Qué evitar:** Vende un producto con precio, no una contratación; no copiar la tira de teclas de piano (es su firma) ni la cantidad de links del footer. El movimiento es sobrio: solo no alcanza para el 'efecto wow' que pidió el dueño.

### 2. Steve Lukather

- **Sitio:** https://www.stevelukather.com/
- **Rol:** artista / estrella + wow motion
- **Puntaje:** 7.9/10 (premium 8 · wow 8 · moderno 9 · conversión 6 · aplica 8)
- **Qué tomar:** Lo que vi: negro, nombre en serif mayúscula de borde a borde sobre video de recital de calidad común oscurecido; dos tarjetas en la base del hero (Next show + Tickets); header con la próxima fecha; segunda pantalla con cifras gigantes ('9 GRAMMYS / 2,000+ ALBUMS') con numerales en el color de acento y fotos chicas inclinadas encima del texto (ver lukather-s2.jpg). Es la prueba de que un video normal + tipografía + un acento alcanzan. Tomar: hero con video oscurecido y nombre gigante, tarjeta 'Próxima fecha / Consultar' dentro del hero, bloque de cifras con numerales dorados, nombre repetido gigante en el footer, reveals por línea (GSAP SplitText + Lenis según el código y la sonda de los jueces).
- **Qué evitar:** Vende entradas: el contacto es un link perdido en el footer. No copiar el naranja ni el menú escondido detrás de 'MENU +' (nuestro público necesita navegación visible). Las fotos inclinadas requieren stills decentes: usar fotogramas de video tratados.

### 3. Jacob & Co

- **Sitio:** https://jacobandco.com/
- **Rol:** wow motion / lujo
- **Puntaje:** 7.4/10 (premium 10 · wow 8 · moderno 9 · conversión 5 · aplica 6)
- **Qué tomar:** Lo que vi: negro puro, un solo objeto iluminado al centro, una frase en serif que ocupa todo el ancho anclada al borde inferior, pills de contorno, paginador de puntos a la derecha y un 'INQUIRE' de contorno siempre arriba a la derecha. Tomar: la fórmula tipográfica (una frase de borde a borde abajo), el CTA discreto y permanente en la esquina ('CONSULTAR'), y la idea de capítulos (Cena show / Corporativo / Privados) con crossfade al scrollear, que los jueces confirmaron con sonda.
- **Qué evitar:** Su lujo depende de renders 3D de nivel mundial que no tenemos; paleta fría sin dorado; capítulos pinneados a pantalla completa son pesados en mobile y la consulta es demasiado tímida para un sitio que tiene que cerrar. Usar pin en UNA sola sección y solo en desktop.

### 4. Rojo Tango, Faena Buenos Aires

- **Sitio:** https://www.rojotango.com/
- **Rol:** cena show local / wow motion barato
- **Puntaje:** 7.0/10 (premium 8 · wow 6 · moderno 6 · conversión 6 · aplica 8)
- **Qué tomar:** Lo que vi: negro puro, video de escenario como hero, frase en Cormorant itálica fina (nuestra misma fuente, mucho más liviana que en el v1) y pill de contorno 'Reservar'. En /el-show: un párrafo grande capturado a mitad de animación, con las últimas palabras todavía apagadas (reveal palabra por palabra ligado al scroll) y dos tarjetas de oferta 'Cena & Show 19:00' / 'Solo Show 20:45' con iconos de qué incluye y botón Reservar propio. Tomar: Cormorant en peso fino y grande, el reveal palabra por palabra, y la tarjeta de oferta (horario/duración + incluye + CTA). Cambiar el rojo por champagne.
- **Qué evitar:** En el hero el logo y el texto pisan a los bailarines y se lee mal (falta velo oscuro). No tiene CTA fijo, WhatsApp es solo texto en el footer, sin testimonios. Una de las capturas internas mostró un aviso de seguridad en lugar del video: no depender de embeds de terceros para el hero.

### 5. Alexandra Capitanescu

- **Sitio:** https://alexandracapitanescu.com/en
- **Rol:** artista / wow motion
- **Puntaje:** 6.9/10 (premium 7 · wow 8 · moderno 8 · conversión 6 · aplica 6)
- **Qué tomar:** Lo que vi: el próximo show armado como un ticket: afiche a la izquierda, fecha gigante en serif ('05 FEB'), ciudad en dos tonos, 'In 52 days', botón con esquinas tipo corchete y borde perforado con código de barras; abajo, lista 'All dates' con ciudades en serif grande. Tomar: la tarjeta-ticket para 'Próximo show' (hoy nuestra agenda es una fila chata), la cuenta regresiva, los botones con corchetes y una intro breve del nombre (los jueces confirmaron la intro con sonda; yo vi el estado posterior).
- **Qué evitar:** Tono gótico, rojo sangre y Times del sistema: mal registro para un tributo romántico. Tomar la estructura, no el clima. La intro con flashes y temblor no va (accesibilidad y público adulto).

### 6. The Rat Pack Is Back

- **Sitio:** https://ratpackisback.com/
- **Rol:** conversión / show tributo
- **Puntaje:** 6.5/10 (premium 6 · wow 2 · moderno 7 · conversión 9 · aplica 8)
- **Qué tomar:** Lo que vi: casi nuestra paleta (negro cálido + champagne), titular Bodoni con la segunda línea en itálica dorada, etiquetas versalitas espaciadas, botón dorado en el header con 'Starting at $89.95' debajo, repetido en el hero; franja de cifras con filetes finos ('3 million tickets sold'); FAQ 'Straight answers' y un recuadro dorado de beneficio ('Always FREE parking'). Es un tributo sin fotografía real y la página de venta más apretada del set. Tomar: el esqueleto de venta (CTA + dato debajo, cifras, comparación contra 'otros shows', datos duros de duración/formato, FAQ en lenguaje llano, pill de temporada).
- **Qué evitar:** Cero movimiento (confirmado por sonda de los jueces). Arte de póster generado por IA con gorros de Papá Noel y logo de feria que abaratan todo: para un doble de una persona real, las imágenes IA son además un riesgo legal. El modal de promo interrumpe. Vende entradas, no contrataciones.

### 7. Banana Split, eventos de lujo Londres

- **Sitio:** https://www.banana-split.com/
- **Rol:** conversión / contratación
- **Puntaje:** 6.7/10 (premium 8 · wow 5 · moderno 7 · conversión 7 · aplica 7)
- **Qué tomar:** Lo que vi: página negra, dos palabras en una display muy fina sobre un video aéreo nocturno muy oscurecido y de poca definición (y aun así se ve caro), con botón de sonido; más abajo 'Host something unforgettable' con el teléfono en la bajada y un formulario de campos de solo subrayado blanco sobre negro que califica la consulta (tipo de evento, invitados, fecha, lugar). Tomar: oscurecer fuerte el video para esconder su calidad, el toggle de sonido, y el formulario de subrayados en la home misma, con las preguntas que califican.
- **Qué evitar:** Nueve campos es demasiado: nosotros 3 (tipo, fecha, ciudad) y que abra WhatsApp. Sin acento cálido, sin CTA fijo, sin chat. Montserrat en el cuerpo se siente genérico. Poco movimiento fuera del video.

### 8. The London Essentials

- **Sitio:** https://thelondonessentials.com/
- **Rol:** conversión WhatsApp-first
- **Puntaje:** 6.0/10 (premium 6 · wow 4 · moderno 5 · conversión 8 · aplica 6)
- **Qué tomar:** Lo que vi: video del hero enmarcado como un cuadro, logotipo serif y, lo importante, un botón de WhatsApp flotante con halo que late en todas las pantallas. Según la ficha y la sonda de los jueces: mensaje prearmado, logos de clientes en escala de grises, un testimonio por vez en itálica dorada gigante y formulario corto de 5 campos con teléfono y mail al lado. Es el único acto premium 'para contratar' del set que pone WhatsApp primero. Tomar: WhatsApp siempre visible con mensaje prearmado, un testimonio gigante por vez, link 'Brochure' (nuestro EPK) para corporativos.
- **Qué evitar:** El velo dorado lechoso sobre el video aplana el contraste y se ve de 2015; tema claro (inverso al nuestro); el CTA del hero 'Find out more' no pide la consulta; el formulario no pregunta fecha ni tipo de evento.

## Momentos wow (sin fotografía nueva)

1. Apertura 'se enciende la sala' (preloader con barrido de luz dorada)

- **Dónde:** Layout Base.astro, solo en la primera visita de la sesión y solo en la home.
- **Cómo:** Overlay negro con 'Luis Rubén Daniele' en Cormorant; un gradiente dorado recorre las letras (background-clip:text + animación de background-position) y el overlay se abre con clip-path hacia el hero. Timeline GSAP de 1,0-1,2 s como máximo, guardado en sessionStorage para no repetir. El HTML del hero ya está pintado debajo (no bloquea LCP). Con prefers-reduced-motion o sin JS el overlay no se muestra.
- **Inspirado en:** Steve Lukather (preloader con porcentaje sobre el nombre, confirmado por jueces) y Alexandra Capitanescu (intro del nombre).
- **Esfuerzo:** Chico

2. Hero de cine: video en loop + titular cinético con líneas enmascaradas

- **Dónde:** Reemplaza el hero actual de index.astro (texto a la izquierda + embed chico a la derecha).
- **Cómo:** <video muted loop playsinline preload="none" poster> propio de 6-10 s, 720p, menos de 1,5 MB (webm + mp4), con velo negro 55-70 %, filtro cálido (sepia/saturate) y el grain que ya existe. Titular en Cormorant itálica peso 300-400 a clamp(3rem, 9vw, 9rem) con GSAP SplitText por líneas (overflow hidden, yPercent 110 a 0, stagger 0,08). Nombre de borde a borde anclado abajo. Botón pausa visible. En mobile o con Save-Data: solo poster + gradiente. Reduced motion: texto visible y video pausado en el poster.
- **Inspirado en:** David Cata (itálica gigante sobre clip cálido), Steve Lukather (video común oscurecido + nombre gigante), Jacob & Co (frase de borde a borde abajo).
- **Esfuerzo:** Medio

3. Tarjeta-ticket 'Próxima fecha' con cuenta regresiva

- **Dónde:** Base del hero en desktop (tarjeta de vidrio) y primera sección en mobile; reemplaza la fila chata de Agenda.
- **Cómo:** Componente Astro que lee data/agenda: fecha gigante en serif ('18 DIC'), ciudad en dos tonos, 'Faltan N días' calculado en cliente, borde perforado hecho con radial-gradient y un botón con esquinas tipo corchete (pseudo-elementos). Si no hay fecha pública, cambia a 'Agenda 2027 abierta: consultá tu fecha'. Entra con un fade/slide de GSAP; sin animación en reduced motion.
- **Inspirado en:** Alexandra Capitanescu (ticket stub) y Steve Lukather (tarjeta Next show en el hero).
- **Esfuerzo:** Chico

4. Cifras gigantes con count-up y fotogramas flotando

- **Dónde:** Justo debajo del hero; reemplaza la lista .proof chiquita del v1 ('+25 años', 'Sala llena', 'Visto en').
- **Cómo:** Tres líneas en Cormorant a clamp(3rem, 8vw, 8rem): numeral en dorado + palabra en marfil ('25 AÑOS DE ESCENARIO', etc., solo cifras reales). ScrollTrigger dispara un count-up (gsap.to sobre un objeto, snap a enteros) y 2-3 fotogramas de video en blanco y negro con grano se desplazan y rotan unos grados con scrub. En mobile los fotogramas quedan fijos. Reduced motion: números finales directos.
- **Inspirado en:** Steve Lukather (bloque '9 GRAMMYS / 2,000+ ALBUMS' con fotos a la deriva) y The Rat Pack Is Back (franja de cifras con filetes).
- **Esfuerzo:** Medio

5. Manifiesto que se enciende palabra por palabra

- **Dónde:** Sección 'El show', en lugar del h2 + párrafo actuales.
- **Cómo:** Un párrafo grande en Cormorant fina (2 a 3 rem); SplitText por palabras con opacidad 0,2 a 1 ligada al scroll (ScrollTrigger scrub, stagger). El texto completo queda en aria-label para lectores de pantalla y visible al 100 % sin JS o con reduced motion.
- **Inspirado en:** Rojo Tango (párrafo capturado a mitad de reveal en /el-show).
- **Esfuerzo:** Chico

6. Video que crece de tarjeta a pantalla completa

- **Dónde:** Sección 'Así se vive el show' (hoy una grilla de 3 miniaturas de YouTube).
- **Cómo:** ScrollTrigger con pin en desktop: el poster del video destacado escala de tarjeta redondeada a full-bleed (clip-path inset + border-radius con scrub) mientras el título entra por máscara; al hacer clic recién ahí se carga el iframe de YouTube (fachada liviana, como el VideoEmbed actual). Los otros clips quedan como tira debajo. En mobile sin pin: reveal simple. Reduced motion: tarjeta estática grande.
- **Inspirado en:** Jacob & Co (capítulos pinneados con crossfade al scrollear).
- **Esfuerzo:** Medio

7. Setlist horizontal por épocas

- **Dónde:** Bloque 'Repertorio' (hoy tres filas de texto chico a la derecha).
- **Cómo:** Tira horizontal con títulos de canciones en serif gigante separados por filetes dorados, una palabra en itálica dorada por época (Pop 80/90, Romances, México). Desktop: sección pinneada que traslada en X con scrub. Mobile y teclado: overflow-x con scroll-snap nativo, sin JS. Solo títulos de canciones, nunca letras. Reduced motion: lista en columnas con filetes.
- **Inspirado en:** The Rat Pack Is Back (lista de canciones con filetes) y Steve Lukather (carrusel arrastrable y ticker).
- **Esfuerzo:** Medio

8. Luz de escenario: spotlight que sigue el cursor + CTA magnético

- **Dónde:** Fondos de hero, cifras y banda de contratación; botones principales.
- **Cómo:** Un radial-gradient champagne muy tenue cuya posición sale de variables CSS actualizadas con gsap.quickTo en pointermove; los botones dorados se desplazan unos píxeles hacia el cursor y tienen un barrido de brillo al hover. Solo con (hover: hover) y (pointer: fine); en touch queda el glow fijo que ya tiene el v1. Apagado en reduced motion.
- **Inspirado en:** Alchemist (línea y luz sobre negro, sin fotos; el glow que sigue al puntero lo infirieron los jueces) y Jacob & Co (un sujeto iluminado sobre negro).
- **Esfuerzo:** Chico

9. Cierre con nombre gigante, invitación personal y transiciones de página

- **Dónde:** CtaBand + Footer, y navegación entre páginas.
- **Cómo:** El footer abre con '¿Hablamos de tu evento?' en itálica y 'Responde Luis personalmente', CTA de WhatsApp y, al fondo, 'LUIS RUBÉN DANIELE' de borde a borde con reveal por máscara. Lenis para scroll suave solo en desktop, sincronizado con ScrollTrigger. Transiciones con el ClientRouter (View Transitions) de Astro: fundido corto con filete dorado, re-inicializando GSAP en astro:page-load y matando triggers en astro:before-swap. Reduced motion: navegación normal.
- **Inspirado en:** David Cata (footer 'Shall we talk about music? He replies himself') y Steve Lukather (nombre gigante en el footer, transiciones Barba, Lenis).
- **Esfuerzo:** Medio

## Mejoras de conversión

- **Un solo CTA dorado, siempre visible, con un dato debajo:** Pill dorado 'Consultar fecha' con ícono de WhatsApp en el header fijo y repetido en el hero y en cada sección; debajo una línea chica que baja la fricción: 'Respondemos en el día · Cotización sin compromiso' (y, si el dueño acepta, 'Shows desde $X'). Hoy el v1 mezcla un botón verde en el hero, uno dorado en el header y un flotante verde: unificar en dorado y dejar el verde solo en el ícono. _(Inspirado en: The Rat Pack Is Back (botón + 'Starting at $89.95' en header y hero), David Cata (mismo botón en header y hero), Jacob & Co (INQUIRE permanente).)_
- **Barra fija inferior en mobile: WhatsApp | Llamar:** En pantallas chicas, una barra de dos celdas pegada abajo que aparece después del hero y reemplaza al botón flotante; cada celda con data-track propio. Respeta safe-area y no tapa el contenido (padding-bottom en body). _(Inspirado en: Gatsby Barcelona (barra dorada de dos celdas 'BOOKINGS | CALL US' bajo cada hero) y The London Essentials (WhatsApp flotante en toda pantalla).)_
- **Mini-consulta de disponibilidad en 3 campos que abre WhatsApp:** En el hero (desktop) o inmediatamente debajo (mobile): Tipo de evento (Cena show / Corporativo / Privado) · Fecha · Ciudad, y un botón 'Consultar disponibilidad' que arma el mensaje de WhatsApp ya completo con esos datos. Campos de solo subrayado sobre negro. Así el lead llega calificado y el bot de ManyChat que viene después recibe datos estructurados. _(Inspirado en: Banana Split (formulario de subrayados en la home con tipo, invitados, fecha y lugar) y The London Essentials (mensaje de WhatsApp prearmado).)_
- **Prueba pegada al botón:** Junto a cada CTA: franja de cifras con filetes, un solo testimonio por vez en itálica dorada gigante (en lugar de las cinco tarjetas chicas del v1) con link a la publicación original, y la tira de salas (Trilenium, Hard Rock Café, etc.) como nombres en monocromo dorado. Solo datos y citas verificables. _(Inspirado en: The Rat Pack Is Back (cifras y premios), The London Essentials (un testimonio gigante por vez), Gatsby Barcelona (logos de socios en dorado).)_
- **Tres ofertas claras con su propio botón:** En la home, pasar de 5 tarjetas de formato iguales a 3 ofertas principales (Cena show · Corporativo · Privado; Casinos/Teatros y Mariachi como variantes adentro). Cada tarjeta: duración, qué incluye con 3-4 iconos de línea, para quién es, y un CTA de WhatsApp con mensaje distinto por formato. _(Inspirado en: Rojo Tango (tarjetas 'Cena & Show 19:00' / 'Solo Show 20:45' con iconos de inclusiones y Reservar en cada una).)_
- **'Cómo funciona' en 3 pasos + respuestas directas:** Antes del CTA final: 1) Nos escribís con fecha y lugar. 2) Te enviamos propuesta y cotización en el día. 3) Señás y reservás la fecha. Al lado, FAQ rebautizada 'Respuestas directas' que contesta sin vueltas precio, anticipación, técnica/sonido y viajes; y una ficha de datos duros (duración, formato, qué necesita la sala). _(Inspirado en: The Rat Pack Is Back (FAQ 'Straight answers' y bloque de datos WHEN / LENGTH).)_
- **Urgencia real por temporada:** Pill discreta junto al CTA con el pico que corresponda: hoy 'Fiestas de fin de año' y enseguida 'San Valentín 2027: fechas limitadas', más la cuenta regresiva del próximo show en la tarjeta-ticket. Solo con disponibilidad cierta; nada de contadores inventados. _(Inspirado en: The Rat Pack Is Back (pill roja 'Holiday shows starting December 1st') y Alexandra Capitanescu ('In 52 days').)_
- **Puertas por audiencia y material para decisores:** En el hero, tres links subrayados (Cena show · Empresas · Fiestas privadas) que llevan a cada oferta, y para corporativos y productores un link visible 'Descargar presentación (EPK)' más teléfono y mail al lado del formulario. _(Inspirado en: ALR Music (tres links de audiencia en el hero, visto en captura) y The London Essentials (link 'Brochure').)_

## Direcciones alternativas

### Alternativa A: Constelación Dorada (sin video, luz y línea)

El wow sale de un motivo gráfico animado en dorado sobre negro (anillos de luz tipo reflector, polvo/bokeh champagne, grano) detrás de Cormorant en mayúsculas muy espaciadas, sin ningún video de fondo. Hero 100 % tipográfico con spotlight que sigue el cursor; los videos quedan solo como embeds al clic.

- **Referencias:** Alchemist (vista: dibujo de línea blanco animado sobre negro estrellado, sin una sola foto). Según los jueces, también Iris K (ola de partículas dorada con Cormorant) y Lorenzi (firma caligráfica gigante sobre grano), que no revisé personalmente.
- **Balance:** A favor: no depende de la calidad ni de los derechos del material filmado, y es muy liviana si se hace con CSS/SVG. En contra: es fría y abstracta para un show romántico, no demuestra en el primer segundo que el artista canta y se parece (que es lo que cierra la consulta), y si se hace con canvas/WebGL castiga a los celulares de gama baja, de donde viene el tráfico de WhatsApp.

### Alternativa B: Cartelera Clásica (editorial, casi sin animación)

Lujo por tipografía, filetes y espacio: titular con segunda línea en itálica dorada, bandas que alternan negro y marfil, tarjetas con marco de doble filete, embudo de venta completo y solo reveals suaves. Es el v1 llevado a su mejor versión, sin Lenis, sin pins y sin video de fondo.

- **Referencias:** The Rat Pack Is Back (estructura y tipografía, cero movimiento) y Rojo Tango (Cormorant fina sobre negro, tarjetas de oferta).
- **Balance:** A favor: la más rápida de construir, la mejor performance y SEO, el menor riesgo en mobile y accesibilidad. En contra: no cumple el pedido explícito de 'animaciones y efecto wow'; queda elegante pero no memorable, cerca de lo que ya hay.

## Orden de trabajo sugerido

1. **Etapa 1:** hero de cine con titular cinético, botón dorado único, barra fija en celular y mini-consulta de 3 campos.
2. **Etapa 2:** cifras gigantes, manifiesto palabra por palabra, tarjeta-ticket de próxima fecha, tres ofertas claras.
3. **Etapa 3:** video que crece a pantalla completa, repertorio horizontal, apertura con barrido dorado, cierre con nombre gigante y transiciones de página.

## Riesgos

- Alcance de mi revisión: miré capturas estáticas (hero y una o dos pantallas con scroll) de las 12 primeras referencias y la home actual; el movimiento lo conozco por el código detectado y por las sondas de los jueces, no por haberlo visto correr. Antes de construir conviene ver en vivo Lukather, David Cata y Jacob & Co.
- Calidad del video: el material disponible es de calidad YouTube/reel. A pantalla completa puede pixelarse; hay que oscurecerlo 55-70 %, darle grado cálido y grano, y probarlo en un monitor grande. Si no aguanta, plan B: fotograma fijo tratado + spotlight (la dirección sigue funcionando).
- Derechos del material: para alojar un loop propio hace falta que el video sea del artista o tener permiso de quien lo filmó (por ejemplo la productora del registro en Trilenium o el canal de TV). Los clips de terceros solo como embed oficial de YouTube. El loop va siempre sin audio.
- Legal del tributo: no usar logo, tipografía, tapas de discos, fotos ni material de prensa oficiales de Luis Miguel; solo títulos de canciones, nunca letras; mantener el aviso de artista independiente visible; revisar la promesa 'suena y se ve como el original' para que no sugiera aval. Nada de imágenes generadas por IA que lo hagan pasar por Luis Miguel (el error de Rat Pack).
- Performance mobile: el video del hero, GSAP y Lenis suman peso. Reglas: poster como LCP, video con preload none y solo en pantallas grandes o buena conexión, scripts de animación cargados después del primer render, sin pins ni Lenis en touch, animar solo transform/opacity. Objetivo: LCP menor a 2,5 s en 4G y Lighthouse mobile de 85 o más; hoy el v1 es casi estático y eso no se puede perder.
- prefers-reduced-motion y sin JS: todo el contenido debe ser visible por defecto y las animaciones sumarse encima (gsap.matchMedia). Nunca dejar texto en opacidad 0 esperando un script; el preloader no puede bloquear si falla el JS.
- Accesibilidad: botón de pausa para el video y la marquesina (movimiento automático de más de 5 s), velo suficiente para contraste del texto sobre video, dorado solo en textos grandes o sobre negro pleno, foco visible, el texto partido por SplitText con aria-label, setlist horizontal operable con teclado, áreas táctiles de 44 px.
- SEO: si el H1 pasa a ser solo el nombre gigante se pierde 'tributo a Luis Miguel en Buenos Aires'. Mantener la frase clave en el H1 (el nombre gigante puede ser decorativo) y no esconder contenido detrás de pins o del preloader.
- Conversión contra espectáculo: cada efecto que demore el primer CTA resta consultas (el caso TY1: booking después de 25.000 px). Preloader de 1,2 s como máximo y una vez por sesión, CTA visible desde el primer fotograma, y medir clics de WhatsApp antes y después.
- Veracidad: cifras, urgencia ('fechas limitadas'), cuenta regresiva y testimonios tienen que ser reales y verificables; un tributo vive de la confianza y una cifra inflada se nota.
- Licencias y mantenimiento: GSAP (incluido SplitText) pasó a ser gratuito en 2025 y Lenis es MIT, pero conviene confirmar la licencia vigente al instalar. Con transiciones de página de Astro hay que limpiar y recrear ScrollTriggers en cada navegación o aparecen saltos.
- Alcance: son 9 momentos; no hacerlos todos juntos. Orden sugerido: hero + CTA/barra mobile + mini-consulta (lo que más mueve la aguja), después cifras, manifiesto y ticket, y al final pin de video, setlist y transiciones.

## Otros finalistas

| Sitio | URL | Frente | Puntaje |
|---|---|---|---|
| ALR Music | https://www.alrmusic.co.uk/ | Vende contrataciones | 6.1 |
| Scott Bradlee's Postmodern Jukebox | https://www.postmodernjukebox.com/ | Artista | 6.0 |
| Gatsby Barcelona | https://gatsbybarcelona.com/ | Lujo / cena show | 5.9 |
| Alchemist (Copenhagen) | https://alchemist.dk/ | Lujo / cena show | 5.8 |
| Iris K - Composer / Violinist | https://theirisk.com/ | Premiado por diseño | 5.8 |
| Michael Jackson - The Story of the King of Pop | https://mj.kevinlagier.com/ | Premiado por diseño | 5.8 |
| Andrea Bocelli | https://www.andreabocelli.com/ | Artista | 5.7 |
| Lorenzi | https://lorenzi.world/ | Premiado por diseño | 5.7 |
| Park Chinois (Mayfair, London) | https://parkchinois.com/ | Lujo / cena show | 5.5 |
| TY1 - DJ & Producer | https://ty1official.com | Premiado por diseño | 5.4 |
| Around Town Entertainment | https://aroundtownent.com/ | Vende contrataciones | 5.3 |
| La Ventana Tango (Buenos Aires) | https://laventanaweb.com/es | Lujo / cena show | 5.1 |
| Eros Ramazzotti | https://ramazzotti.com/ | Artista | 4.9 |
| Serhat Durmus | https://serhatdurmus.com/ | Premiado por diseño | 4.9 |
| Tango Porteno (Buenos Aires) | https://www.tangoporteno.com.ar/ | Lujo / cena show | 4.9 |
| Carlos Rivera | https://www.carlosrivera.com.mx/ | Artista | 4.6 |
| Bluewater Kings Band | https://www.bluewaterkingsband.com/ | Vende contrataciones | 4.6 |
