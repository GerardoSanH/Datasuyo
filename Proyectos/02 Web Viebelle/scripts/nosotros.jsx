// Vie Belle — Nosotros (página completa)
// Componentes específicos para nosotros.html

// Iconos de línea (estética lux)
const NosIcons = {
  door: (
    <svg viewBox="0 0 40 40" width="26" height="26" fill="none">
      <rect x="11" y="6" width="18" height="28" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
      <circle cx="24.5" cy="20" r="1.4" fill="currentColor"/>
      <path d="M11 34h18" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  ),
  clipboard: (
    <svg viewBox="0 0 40 40" width="26" height="26" fill="none">
      <rect x="9" y="8" width="22" height="26" rx="2" stroke="currentColor" strokeWidth="1.2"/>
      <rect x="15" y="5" width="10" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M14 18h12M14 23h12M14 28h7" stroke="currentColor" strokeWidth="1.1"/>
    </svg>
  ),
  cross: (
    <svg viewBox="0 0 40 40" width="26" height="26" fill="none">
      <path d="M20 6l12 5v8c0 8-5 13-12 15-7-2-12-7-12-15v-8l12-5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M20 15v10M15 20h10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 40 40" width="26" height="26" fill="none">
      <path d="M20 31c-7-4.5-11-9-11-14a5.5 5.5 0 0 1 11-2 5.5 5.5 0 0 1 11 2c0 5-4 9.5-11 14Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
    </svg>
  ),
};

function NosotrosHero() {
  const revealRef = useReveal();
  return (
    <section className="nos-hero" ref={revealRef}>
      <div className="container nos-hero-grid">
        <div className="nos-hero-text">
          <span className="eyebrow" data-reveal>Nosotros</span>
          <h1 className="serif" data-reveal style={{'--delay':'120ms'}}>
            Más de diez años <br/>
            <em>esculpiendo confianza.</em>
          </h1>
          <p data-reveal style={{'--delay':'260ms'}}>
            Somos un centro especializado en cirugía y medicina estética. Cada procedimiento
            está pensado para realzar tu belleza natural — con técnica refinada, criterio estético
            y un acompañamiento integral antes, durante y después.
          </p>
          <div className="nos-hero-meta" data-reveal style={{'--delay':'400ms'}}>
            <div><b className="serif">+10</b><span>Años de experiencia</span></div>
            <div><b className="serif"><Counter to="4200" suffix="+"/></b><span>Procedimientos</span></div>
            <div><b className="serif"><Counter to="98" suffix="%"/></b><span>Satisfacción</span></div>
          </div>
        </div>
        <div className="nos-hero-art" data-reveal="right" style={{'--delay':'200ms'}}>
          <div className="imgph nos-hero-img" data-has-img="true"><img src="assets/doctor/dr-crop.jpg" alt="Dr. David Ortega"/></div>
          <div className="nos-hero-caption">
            <span className="eyebrow">Fundador</span>
            <strong className="serif">Dr. David Ortega</strong>
            <span>Cirujano plástico — SAPS · ICBS</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// Sección: presentación de la clínica con grid de iconos (estética lux)
function NosotrosEspacio() {
  const revealRef = useReveal();
  const spaces = [
    { ic: NosIcons.door,      name: 'Recepción',          desc: 'Un espacio sereno y discreto donde inicia cada experiencia Vie Belle.' },
    { ic: NosIcons.clipboard, name: 'Consultorio',        desc: 'Privacidad y luz natural para tu evaluación personalizada con el especialista.' },
    { ic: NosIcons.cross,     name: 'Quirófano',          desc: 'Tecnología de última generación y protocolos de seguridad certificados.' },
    { ic: NosIcons.heart,     name: 'Sala post-operatoria', desc: 'Comodidad y acompañamiento para una recuperación tranquila y cuidada.' },
  ];
  return (
    <section className="nos-espacio" ref={revealRef}>
      <div className="container">
        <div className="nos-section-head" data-reveal>
          <span className="eyebrow">Nuestro espacio</span>
          <h2 className="serif">Una clínica diseñada para <em>cuidarte en cada detalle.</em></h2>
        </div>
        <div className="nos-espacio-grid">
          {spaces.map((s, i) => (
            <article key={s.name} className="nos-espacio-card" data-reveal style={{'--delay': (i*100) + 'ms'}}>
              <span className="nos-espacio-ic">{s.ic}</span>
              <h3 className="serif">{s.name}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function NosotrosDoctor() {
  const revealRef = useReveal();
  const credentials = [
    'Cirujano plástico certificado — Universidad Nacional Mayor de San Marcos',
    'Miembro activo SAPS (Sociedad de Cirugía Plástica del Perú)',
    'International Board of Cosmetic Surgery (ICBS)',
    'Especialista en Lipo 360 y armonización facial',
    'Formación continua en Colombia, Brasil y México',
  ];
  return (
    <section className="nos-doctor" ref={revealRef}>
      <div className="container nos-doctor-grid">
        <div className="nos-doctor-photo" data-reveal="left">
          <img src="assets/doctor/dr-ortega.jpg" alt="Dr. David Ortega en consulta"/>
          <span className="nos-doctor-badge serif">desde 2013</span>
        </div>
        <div className="nos-doctor-copy" data-reveal style={{'--delay':'200ms'}}>
          <span className="eyebrow">El cirujano</span>
          <h2 className="serif">
            Dr. David Ortega. <br/>
            <em>Doce años, una misma filosofía.</em>
          </h2>
          <blockquote className="nos-doctor-quote serif">
            "Mi compromiso no es transformar a mis pacientes — es ayudarlos a reconocerse
            en su mejor versión. La cirugía es una herramienta; la sensibilidad estética
            es lo que define el resultado."
          </blockquote>
          <ul className="nos-doctor-creds">
            {credentials.map(c => (
              <li key={c}><Icon.arrow/> <span>{c}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function NosotrosFilosofia() {
  const revealRef = useReveal();
  const valores = [
    { t: 'Seguridad',   d: 'Quirófano certificado, anestesiólogo titulado y protocolos internacionales en cada procedimiento.' },
    { t: 'Modernidad',  d: 'Técnicas y tecnología de vanguardia — formación continua del equipo en Latinoamérica y Europa.' },
    { t: 'Naturalidad', d: 'Cada resultado se diseña para respetar la anatomía única del paciente. No transformamos, realzamos.' },
    { t: 'Elegancia',   d: 'Una experiencia cuidada en cada detalle, desde la primera consulta hasta el control post-operatorio.' },
  ];
  return (
    <section className="nos-filosofia" ref={revealRef}>
      <div className="container">
        <div className="nos-section-head" data-reveal>
          <span className="eyebrow">Filosofía</span>
          <h2 className="serif">Cuatro principios que <em>guían cada decisión.</em></h2>
        </div>
        <div className="nos-valores-grid">
          {valores.map((v, i) => (
            <article key={v.t} className="nos-valor" data-reveal style={{'--delay': (i*120) + 'ms'}}>
              <span className="nos-valor-num serif">0{i+1}</span>
              <h3 className="serif">{v.t}</h3>
              <p>{v.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function NosotrosEquipo() {
  const revealRef = useReveal();
  const team = [
    { name: 'Dr. David Ortega', role: 'Cirujano plástico',         tag: 'Fundador',   img: 'assets/doctor/dr-crop.jpg' },
    { name: 'Dra. C. Rivas',    role: 'Medicina estética facial',  tag: 'No quirúrgico', img: 'assets/clinica/estetica.jpg' },
    { name: 'Lic. M. Quispe',   role: 'Postoperatorio y faja-terapia', tag: 'Cuidado',    img: 'assets/equipo/team-3.svg' },
    { name: 'Lic. A. Ríos',     role: 'Cosmetología avanzada',     tag: 'Cosmetología', img: 'assets/equipo/team-4.svg' },
  ];
  return (
    <section className="nos-equipo" ref={revealRef}>
      <div className="container">
        <div className="nos-section-head" data-reveal>
          <span className="eyebrow">Equipo médico</span>
          <h2 className="serif">Un equipo de especialistas que <em>comparten una misma vocación.</em></h2>
        </div>
        <div className="nos-team-grid">
          {team.map((m, i) => (
            <article key={m.name} className="nos-team-card" data-reveal style={{'--delay': (i*100) + 'ms'}}>
              <div className="nos-team-mono">
                <span className="serif">{m.name.split(' ').filter(w=>w.length>2).slice(0,2).map(w=>w[0]).join('')}</span>
              </div>
              <div className="nos-team-info">
                <span className="vb-product-tag">{m.tag}</span>
                <h3 className="serif">{m.name}</h3>
                <p>{m.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function NosotrosReconocimientos() { return null; }

function NosotrosCTA() {
  const revealRef = useReveal();
  return (
    <section className="nos-cta" ref={revealRef}>
      <div className="container nos-cta-inner">
        <div className="nos-cta-content">
          <span className="eyebrow">Tu primera consulta</span>
          <h2 className="serif">¿Listo para conocer <br/><em>nuestro espacio?</em></h2>
          <p>Agenda una conversación sin compromiso. Te recibimos en nuestra sede de Magdalena del Mar.</p>
          <div className="nos-cta-actions">
            <a href={CONTACT_HREF} className="btn btn-gold">Agendar consulta</a>
            <a href={VB_WA()} className="btn btn-ghost-light"><Icon.whatsapp/> Escribir por WhatsApp</a>
          </div>
        </div>
        <div className="nos-cta-media" data-reveal="right">
          <div className="imgph nos-cta-img" data-has-img="true"><img src="assets/clinica/estetica.jpg" alt="Espacio de la clínica Vie Belle"/></div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, {
  NosotrosHero, NosotrosEspacio, NosotrosDoctor,
  NosotrosFilosofia, NosotrosEquipo, NosotrosCTA
});
