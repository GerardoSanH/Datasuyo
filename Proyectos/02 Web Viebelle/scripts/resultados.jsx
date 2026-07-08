// Vie Belle — Resultados (página completa)

// Iconos de línea (estética lux)
const ResIcons = {
  chat: (
    <svg viewBox="0 0 40 40" width="24" height="24" fill="none">
      <path d="M8 11h24v15H19l-7 6v-6H8V11Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M14 17h12M14 21h8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
    </svg>
  ),
  ruler: (
    <svg viewBox="0 0 40 40" width="24" height="24" fill="none">
      <rect x="7" y="14" width="26" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M13 14v4M19 14v6M25 14v4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
    </svg>
  ),
  cross: (
    <svg viewBox="0 0 40 40" width="24" height="24" fill="none">
      <path d="M20 6l12 5v8c0 8-5 13-12 15-7-2-12-7-12-15v-8l12-5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M20 15v10M15 20h10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 40 40" width="24" height="24" fill="none">
      <path d="M20 31c-7-4.5-11-9-11-14a5.5 5.5 0 0 1 11-2 5.5 5.5 0 0 1 11 2c0 5-4 9.5-11 14Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
    </svg>
  ),
};

function ResultadosHero() {
  const revealRef = useReveal();
  return (
    <section className="res-hero res-hero--plain" ref={revealRef}>
      <div className="container res-hero-content">
        <span className="eyebrow" data-reveal>Resultados</span>
        <h1 className="serif" data-reveal style={{'--delay':'120ms'}}>
          El trabajo <br/>
          <em>habla por sí mismo.</em>
        </h1>
        <p data-reveal style={{'--delay':'260ms'}}>
          Una mirada al oficio de Vie Belle — los procedimientos que realizamos,
          nuestro método y los resultados que cuidamos junto a cada paciente.
        </p>
        <div className="res-hero-cta" data-reveal style={{'--delay':'400ms'}}>
          <a href="#galeria" className="btn btn-gold">Ver galería <Icon.arrow/></a>
          <a href={CONTACT_HREF} className="btn btn-ghost-light">Agendar consulta</a>
        </div>
      </div>
    </section>
  );
}

// Galería de procedimientos del doctor
function ResultadosGaleria() {
  const lb = useLightbox();
  const procedimientos = [
    {
      name: 'Lipo 360',
      tag: 'Corporal · Quirúrgico',
      imgs: ['assets/servicios/hero-body.jpg','assets/servicios/marked-abdomen.jpg','assets/antes-despues/ba-after.jpg'],
      desc: 'Esculpido completo del tronco — flancos, abdomen y espalda — en una sola sesión. El procedimiento insignia del Dr. Ortega.',
    },
    {
      name: 'LipoFast',
      tag: 'Corporal · Quirúrgico',
      imgs: ['assets/servicios/marked-abdomen.jpg','assets/antes-despues/ba-before.jpg','assets/antes-despues/ba-after.jpg'],
      desc: 'Lipoescultura express en zonas específicas. Ideal para retoques puntuales con tiempo de recuperación reducido.',
    },
    {
      name: 'Aumento mamario',
      tag: 'Mamas · Quirúrgico',
      imgs: ['assets/servicios/svc-torso.jpg','assets/antes-despues/mamario-before.jpg','assets/antes-despues/mamario-after.jpg'],
      desc: 'Implantes redondos o anatómicos seleccionados a la medida del paciente. Resultados naturales y proporcionados.',
    },
    {
      name: 'Rinoplastia',
      tag: 'Facial · Quirúrgico',
      imgs: ['assets/servicios/svc-facial.jpg','assets/antes-despues/rinoplastia-before.jpg','assets/antes-despues/rinoplastia-after.jpg'],
      desc: 'Armonización del perfil nasal con técnica refinada. El objetivo es un resultado que conserve tu identidad facial.',
    },
    {
      name: 'Blefaroplastia',
      tag: 'Facial · Quirúrgico',
      imgs: ['assets/servicios/facial-eyes.jpg','assets/antes-despues/blefaro-before.jpg','assets/antes-despues/blefaro-after.jpg'],
      desc: 'Rejuvenecimiento de párpado superior e inferior. Mirada descansada sin cambios drásticos en la expresión.',
    },
    {
      name: 'Lifting facial',
      tag: 'Facial · Quirúrgico',
      imgs: ['assets/servicios/svc-facial.jpg','assets/servicios/facial-eyes.jpg','assets/clinica/estetica.jpg'],
      desc: 'Resultados naturales sin la tensión del lifting tradicional. Trabajo en planos profundos para una apariencia armónica.',
    },
  ];
  const revealRef = useReveal();
  return (
    <section id="galeria" className="res-galeria" ref={revealRef}>
      <div className="container">
        <div className="nos-section-head" data-reveal>
          <span className="eyebrow">Procedimientos</span>
          <h2 className="serif">Nuestros procedimientos <em>más realizados.</em></h2>
        </div>

        <div className="res-grid">
          {procedimientos.map((p, i) => (
            <article key={p.name} className="res-card" data-reveal style={{'--delay': (i*100) + 'ms'}}>
              <div className="res-card-img-wrap">
                <CardImageRotator
                  images={p.imgs}
                  alt={p.name}
                  interval={3500 + i*250}
                  onOpen={lb.open}
                />
                <span className="res-card-tag">{p.tag}</span>
              </div>
              <div className="res-card-body">
                <h3 className="serif">{p.name}</h3>
                <p>{p.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      {lb.node}
    </section>
  );
}

// Método — 4 pasos con iconos (estética lux, sin fotos crudas)
function ResultadosMetodo() {
  const pasos = [
    { n: '01', ic: ResIcons.chat,  title: 'Consulta',       desc: 'Conversación íntima donde escuchamos qué buscas y evaluamos qué es realmente posible.' },
    { n: '02', ic: ResIcons.ruler, title: 'Plan a medida',  desc: 'Diseñamos un plan que respeta tu anatomía, tu agenda y tu presupuesto.' },
    { n: '03', ic: ResIcons.cross, title: 'Procedimiento',  desc: 'En quirófano certificado, con anestesiólogo titulado y protocolos internacionales.' },
    { n: '04', ic: ResIcons.heart, title: 'Acompañamiento', desc: 'Controles, faja-terapia y cuidados post-operatorios hasta consolidar el resultado.' },
  ];
  const revealRef = useReveal();
  return (
    <section className="res-metodo" ref={revealRef}>
      <div className="container">
        <div className="nos-section-head" data-reveal>
          <span className="eyebrow">El método</span>
          <h2 className="serif">Cuatro pasos donde <em>nada queda al azar.</em></h2>
        </div>
        <div className="res-metodo-grid">
          {pasos.map((p, i) => (
            <article key={p.n} className="res-paso" data-reveal style={{'--delay': (i*120) + 'ms'}}>
              <div className="res-paso-top">
                <span className="res-paso-ic">{p.ic}</span>
                <span className="res-paso-num serif">{p.n}</span>
              </div>
              <div className="res-paso-body">
                <h3 className="serif">{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Antes / después (reutilizamos el componente del home)
function ResultadosBeforeAfter() { return <Resultados/>; }

// Cita destacada del doctor
function ResultadosCita() {
  const revealRef = useReveal();
  return (
    <section className="res-cita" ref={revealRef}>
      <div className="container res-cita-grid">
        <div className="res-cita-photo imgph" data-has-img="true" data-reveal="left">
          <img src="assets/doctor/dr-ortega.jpg" alt="Dr. David Ortega"/>
        </div>
        <div className="res-cita-copy" data-reveal style={{'--delay':'200ms'}}>
          <span className="eyebrow">Filosofía del cirujano</span>
          <blockquote className="serif">
            "Cada cuerpo cuenta una historia. <em>Mi trabajo</em> es escucharla y devolverla
            en su mejor versión — nunca cambiarla por otra."
          </blockquote>
          <div className="res-cita-sign">
            <strong>Dr. David Ortega</strong>
            <span>Fundador · Vie Belle</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ResultadosCTA() {
  return (
    <section className="res-cta">
      <div className="container res-cta-inner">
        <div>
          <span className="eyebrow">Tu caso también</span>
          <h2 className="serif">Cada resultado <em>empieza con una consulta.</em></h2>
        </div>
        <div className="res-cta-actions">
          <a href={CONTACT_HREF} className="btn btn-gold">Agendar consulta</a>
          <a href={VB_WA()} className="btn"><Icon.whatsapp/> WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, {
  ResultadosHero, ResultadosGaleria, ResultadosMetodo,
  ResultadosBeforeAfter, ResultadosCita, ResultadosCTA
});
