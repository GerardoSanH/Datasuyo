// Vie Belle — LUX Hero (matches the champagne/gold reference)

const LuxIcons = {
  body: (
    <svg viewBox="0 0 48 48" fill="none" width="30" height="30">
      <path d="M24 8c-4 0-7 3-7 7 0 3 2 5 2 8l-2 12c-.3 2 1 3 3 3h8c2 0 3.3-1 3-3l-2-12c0-3 2-5 2-8 0-4-3-7-7-7Z" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M17 22h14M19 31h10" stroke="currentColor" strokeWidth="1.1" strokeDasharray="2 2"/>
    </svg>
  ),
  leaf: (
    <svg viewBox="0 0 48 48" fill="none" width="30" height="30">
      <path d="M14 34c0-12 8-20 20-20 0 12-8 20-20 20Z" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M14 34c4-8 9-13 16-16" stroke="currentColor" strokeWidth="1.1"/>
    </svg>
  ),
  target: (
    <svg viewBox="0 0 48 48" fill="none" width="30" height="30">
      <circle cx="24" cy="24" r="11" stroke="currentColor" strokeWidth="1.3"/>
      <circle cx="24" cy="24" r="4" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M24 9v5M24 34v5M9 24h5M34 24h5" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  ),
  people: (
    <svg viewBox="0 0 48 48" fill="none" width="32" height="32">
      <circle cx="19" cy="18" r="6" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M9 36c0-6 4.5-10 10-10s10 4 10 10" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M30 14a6 6 0 0 1 0 12M33 36c0-5-2-8-5-9.5" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  ),
  star: (
    <svg viewBox="0 0 48 48" fill="none" width="32" height="32">
      <path d="M24 8l4.6 9.3 10.4 1.5-7.5 7.3 1.8 10.3L24 31.6l-9.3 4.8 1.8-10.3-7.5-7.3 10.4-1.5L24 8Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 48 48" fill="none" width="32" height="32">
      <path d="M24 7l13 5v9c0 9-5.5 15-13 18-7.5-3-13-9-13-18v-9l13-5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <path d="M18 24l4 4 8-8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  play: (
    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
      <path d="M8 6l10 6-10 6V6Z" fill="currentColor"/>
    </svg>
  ),
  chevron: (
    <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

function HeroLux() {
  const SERVICIOS_HREF = (typeof window !== 'undefined' && window.__VB_SERVICIOS_HREF) || 'servicios.html';
  const CONTACT_HREF = (typeof window !== 'undefined' && window.__VB_CONTACT_HREF) || 'index.html#contacto';

  // rotating "slides" — each shows a featured procedure
  const slides = [
    {
      eyebrow: 'Lipo 360',
      title: <>Define tu figura, <br/><em>sin complicaciones.</em></>,
      features: [
        { icon: LuxIcons.body,   label: '360°', sub: 'Abdomen, cintura,\nflancos y espalda' },
        { icon: LuxIcons.leaf,   label: 'Recuperación', sub: 'rápida' },
        { icon: LuxIcons.target, label: 'Resultados', sub: 'naturales' },
      ],
      zones: ['Abdomen', 'Cintura', 'Flancos', 'Espalda baja'],
      img: 'assets/servicios/hero-body.jpg',
      alt: 'Lipo 360 — zonas de tratamiento',
    },
    {
      eyebrow: 'Rinoplastia',
      title: <>Armoniza tu perfil, <br/><em>realza tu esencia.</em></>,
      features: [
        { icon: LuxIcons.target, label: 'Precisión', sub: 'milimétrica' },
        { icon: LuxIcons.leaf,   label: 'Recuperación', sub: 'guiada' },
        { icon: LuxIcons.body,   label: 'Resultado', sub: 'que conserva\ntu identidad' },
      ],
      zones: ['Puente', 'Punta', 'Dorso', 'Base'],
      img: 'assets/servicios/svc-facial.jpg',
      alt: 'Rinoplastia — armonización facial',
    },
    {
      eyebrow: 'Medicina estética',
      title: <>Belleza sin cirugía, <br/><em>resultados visibles.</em></>,
      features: [
        { icon: LuxIcons.leaf,   label: 'Sin', sub: 'tiempo de\nrecuperación' },
        { icon: LuxIcons.target, label: 'Tratamientos', sub: 'a medida' },
        { icon: LuxIcons.body,   label: 'Naturalidad', sub: 'en cada gesto' },
      ],
      zones: ['Frente', 'Pómulos', 'Labios', 'Mentón'],
      img: 'assets/clinica/estetica.jpg',
      alt: 'Medicina estética — tratamiento en cabina',
    },
  ];

  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  React.useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive(a => (a + 1) % slides.length), 6500);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  const s = slides[active];

  return (
    <section id="home" className="lux-hero"
             onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="lux-hero-main container">

        {/* vertical dot slider */}
        <div className="lux-dots" role="tablist" aria-label="Procedimientos destacados">
          {slides.map((_, i) => (
            <button key={i} className="lux-dot" data-active={i === active}
                    onClick={() => setActive(i)} aria-label={`Slide ${i + 1}`}/>
          ))}
        </div>

        {/* LEFT — copy */}
        <div className="lux-hero-left" key={active}>
          <span className="eyebrow">{s.eyebrow}</span>
          <h1 className="serif lux-hero-title">{s.title}</h1>
          <div className="lux-features">
            {s.features.map((f, i) => (
              <div className="lux-feature" key={i}>
                <span className="lux-feature-ic">{f.icon}</span>
                <div className="lux-feature-tx">
                  <strong>{f.label}</strong>
                  {f.sub.split('\n').map((line, j) => <span key={j}>{line}</span>)}
                </div>
              </div>
            ))}
          </div>
          <a href={SERVICIOS_HREF} className="btn btn-gold lux-hero-cta">Conoce más {LuxIcons.chevron}</a>
        </div>

        {/* RIGHT — body image + zone pills */}
        <div className="lux-hero-right">
          <div className="lux-hero-img" key={'img-'+active}>
            <img src={s.img} alt={s.alt}/>
          </div>
        </div>
      </div>

      {/* GLASS PANEL — un solo cuadro: video + antes/después */}
      <div className="lux-hero-cards container">
        <div className="lux-panel">
          <div className="lux-panel-video">
            <div className="lux-card-video-tx">
              <span className="lux-card-kicker">Tecnología avanzada</span>
              <h3 className="serif">Resultados que <br/><em>se notan.</em></h3>
              <a href="#resultados" className="lux-video-link">
                <span className="lux-play">{LuxIcons.play}</span>
                Ver cómo funciona
              </a>
            </div>
            <div className="lux-card-video-img">
              <img src="assets/servicios/marked-abdomen.jpg" alt=""/>
            </div>
          </div>

          <div className="lux-panel-div" aria-hidden="true"></div>

          <div className="lux-panel-ba">
            <span className="lux-card-kicker">Resultados reales</span>
            <div className="lux-ba-pair">
              <figure>
                <img src="assets/antes-despues/ba-before.jpg" alt="Antes"/>
                <figcaption>Antes</figcaption>
              </figure>
              <span className="lux-ba-plus">+</span>
              <figure>
                <img src="assets/antes-despues/ba-after.jpg" alt="Después"/>
                <figcaption>Después</figcaption>
              </figure>
            </div>
            <button className="lux-ba-next" aria-label="Siguiente">{LuxIcons.chevron}</button>
          </div>
        </div>
      </div>

    </section>
  );
}

Object.assign(window, { HeroLux, LuxIcons });
