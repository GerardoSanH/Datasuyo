// Vie Belle — main sections
// Mobile-first, navy + gold editorial aesthetic.

const NAV_ITEMS = (typeof window !== 'undefined' && window.__VB_NAV_ITEMS) || [
  { href: 'index.html#home',        label: 'Inicio' },
  { href: 'servicios.html',         label: 'Servicios' },
  { href: 'productos.html',         label: 'Productos' },
  { href: 'nosotros.html',          label: 'Nosotros' },
  { href: 'resultados.html',        label: 'Resultados' },
  { href: 'index.html#contacto',    label: 'Contacto' },
];

const CONTACT_HREF = (typeof window !== 'undefined' && window.__VB_CONTACT_HREF) || 'index.html#contacto';
const SERVICIOS_HREF = (typeof window !== 'undefined' && window.__VB_SERVICIOS_HREF) || 'servicios.html';
const PRODUCTOS_HREF = (typeof window !== 'undefined' && window.__VB_PRODUCTOS_HREF) || 'productos.html';
const HOME_HREF = (typeof window !== 'undefined' && window.__VB_HOME_HREF) || 'index.html';

// ─── NAV ─────────────────────────────────────────────────────────────
function Nav({ dark }) {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener('scroll', on); return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className="vb-nav" data-scrolled={scrolled} data-open={open}>
      <a href={HOME_HREF} className="vb-nav-logo"><LogoLockup small={scrolled} /></a>
      <nav className="vb-nav-links">
        {NAV_ITEMS.map(n => (
          <a key={n.href} href={n.href}>{n.label}</a>
        ))}
      </nav>
      <a href={CONTACT_HREF} className="vb-nav-cta btn btn-gold">Agendar consulta</a>
      <button className="vb-nav-burger" aria-label="Menú" onClick={() => setOpen(o => !o)}>
        <span /><span /><span />
      </button>
      {open && (
        <div className="vb-nav-mobile">
          {NAV_ITEMS.map(n => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
          <a href={CONTACT_HREF} onClick={() => setOpen(false)} className="btn btn-gold" style={{marginTop:24}}>Agendar consulta</a>
        </div>
      )}
    </header>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────
function Hero({ variant }) {
  // variant: 'editorial' | 'fullphoto' | 'minimal'
  if (variant === 'fullphoto') {
    return (
      <section id="home" className="vb-hero vb-hero--fullphoto">
        <div className="vb-hero-bg imgph" data-has-img="true">
          <img src="assets/clinica/ambient.jpg" alt=""/>
        </div>
        <div className="vb-hero-fp-content container">
          <span className="eyebrow">Vie Belle · Lima, Perú</span>
          <h1 className="serif">No solo es ciencia, <br/><em>es un arte.</em></h1>
          <p>Cirugía y medicina estética de excelencia. Resultados naturales, cuidado integral.</p>
          <div className="vb-hero-cta">
            <a href={SERVICIOS_HREF} className="btn btn-gold">Ver servicios</a>
            <a href={CONTACT_HREF} className="btn btn-ghost-light">Agendar consulta</a>
          </div>
        </div>
      </section>
    );
  }
  if (variant === 'minimal') {
    return (
      <section id="home" className="vb-hero vb-hero--minimal container">
        <span className="eyebrow">Cirugía & medicina estética</span>
        <h1 className="serif vb-hero-mini-h1">
          La belleza que ya <br/>habita en ti, <br/><em>revelada con arte.</em>
        </h1>
        <div className="vb-hero-mini-meta">
          <div><b>2013</b><span>Operando desde</span></div>
          <div><b>+4 200</b><span>Procedimientos</span></div>
          <div><b>4</b><span>Especialistas</span></div>
        </div>
        <a href={SERVICIOS_HREF} className="btn btn-gold">Explorar tratamientos <Icon.arrow/></a>
      </section>
    );
  }
  // editorial split (default)
  const revealRef = useReveal();
  return (
    <section id="home" className="vb-hero vb-hero--editorial" ref={revealRef}>
      <div className="vb-hero-text container">
        <span className="eyebrow" data-reveal style={{'--delay':'0ms'}}>No solo es ciencia, es un arte</span>
        <h1 className="serif" data-reveal style={{'--delay':'120ms'}}>
          Tu mejor versión, <br/>
          esculpida con <em>precisión</em><br/>
          y <em>naturalidad.</em>
        </h1>
        <p className="vb-hero-lede" data-reveal style={{'--delay':'260ms'}}>
          Vie Belle es un centro especializado en cirugía y medicina estética donde cada
          procedimiento se diseña a medida — para realzar lo que ya eres, no para cambiarte.
        </p>
        <div className="vb-hero-cta" data-reveal style={{'--delay':'380ms'}}>
          <a href={CONTACT_HREF} className="btn btn-gold">Agendar consulta</a>
          <a href={SERVICIOS_HREF} className="btn">Ver tratamientos <Icon.arrow/></a>
        </div>
      </div>
      <div className="vb-hero-art" data-reveal="right" style={{'--delay':'200ms'}}>
        <div className="imgph vb-hero-img-1" data-has-img="true"><img src="assets/servicios/svc-facial.jpg" alt=""/></div>
        <div className="imgph vb-hero-img-2" data-has-img="true"><img src="assets/servicios/marked-abdomen.jpg" alt=""/></div>
      </div>
    </section>
  );
}

// (Tira de valores eliminada por feedback del cliente.)
function ValuesMarquee() { return null; }

// ─── SERVICIOS ───────────────────────────────────────────────────────
const SERVICIOS = {
  quirurgicos: {
    label: 'Quirúrgicos',
    eyebrow: '01',
    summary: 'Procedimientos de día y de mayor alcance, ejecutados en quirófano por el Dr. Ortega.',
    groups: [
      {
        title: 'Corporal',
        items: [
          { name: 'LipoFast',     desc: 'Lipoescultura express de zonas específicas.' },
          { name: 'Lipo 360',     desc: 'Esculpido completo del tronco en un solo día.' },
          { name: 'Aumento mamario',   desc: 'Implantes redondos o anatómicos a medida.' },
          { name: 'Levantamiento mamario', desc: 'Pexia para devolver firmeza y forma.' },
          { name: 'Reducción mamaria', desc: 'Alivio físico y resultado estético natural.' },
        ],
      },
      {
        title: 'Facial',
        items: [
          { name: 'Blefaroplastia',  desc: 'Rejuvenecimiento de párpados superior e inferior.' },
          { name: 'Rinoplastia',     desc: 'Armonización del perfil nasal.' },
          { name: 'Lifting facial',  desc: 'Resultados naturales, sin efecto tensionado.' },
        ],
      },
    ],
  },
  no_quirurgicos: {
    label: 'No quirúrgicos',
    eyebrow: '02',
    summary: 'Tratamientos faciales invasivos y no invasivos para mantener tu resultado.',
    groups: [
      {
        title: 'Inyectables',
        items: [
          { name: 'Botox',            desc: 'Suaviza líneas de expresión sin congelar.' },
          { name: 'Ácido hialurónico',desc: 'Volumen y contorno en labios, pómulos, mentón.' },
          { name: 'Bioestimuladores', desc: 'Activan colágeno para una piel firme.' },
        ],
      },
      {
        title: 'No invasivos',
        items: [
          { name: 'Limpieza profunda', desc: 'Ritual facial profesional con extracción.' },
          { name: 'Peelings químicos', desc: 'Renueva textura, mancha y luminosidad.' },
          { name: 'Radiofrecuencia',   desc: 'Tensa y redefine sin agujas.' },
        ],
      },
    ],
  },
};

// Top 3 servicios destacados (signature) — para Home
const SERVICIOS_DESTACADOS = [
  { name: 'Lipo 360',         tag: 'Corporal', img: 'assets/servicios/hero-body.jpg',         desc: 'Esculpido completo del tronco en un solo día — nuestro procedimiento insignia.' },
  { name: 'Rinoplastia',      tag: 'Facial',   img: 'assets/servicios/svc-facial.jpg',  desc: 'Armonización del perfil nasal con técnica refinada y resultado natural.' },
  { name: 'Aumento mamario',  tag: 'Mamas',    img: 'assets/servicios/svc-torso.jpg',      desc: 'Implantes redondos o anatómicos personalizados a tu anatomía.' },
];

function Servicios() {
  const revealRef = useReveal();
  return (
    <section id="servicios" className="vb-servicios container" ref={revealRef}>
      <div className="section-head">
        <div data-reveal>
          <span className="eyebrow">Servicios destacados</span>
          <h2 className="serif">Nuestros tratamientos <em>insignia.</em></h2>
        </div>
        <p data-reveal style={{'--delay':'120ms'}}>
          Los procedimientos más solicitados del Dr. Ortega — una muestra de lo que hacemos.
          Conoce el catálogo completo de cirugía estética y medicina no quirúrgica en
          nuestra página dedicada.
        </p>
      </div>

      <div className="vb-svc-cards">
        {SERVICIOS_DESTACADOS.map((it, i) => (
          <article key={it.name} className="vb-svc-card" data-reveal style={{'--delay': (i*120) + 'ms'}}>
            <div className="imgph vb-svc-card-img" data-has-img="true"><img src={it.img} alt={it.name}/></div>
            <div className="vb-svc-card-body">
              <span className="vb-svc-card-group">{it.tag}</span>
              <h3 className="serif">{it.name}</h3>
              <p>{it.desc}</p>
              <a href={SERVICIOS_HREF} className="vb-svc-card-link">Saber más <Icon.arrow/></a>
            </div>
          </article>
        ))}
      </div>

      <div className="vb-section-cta" data-reveal>
        <span className="serif">Más de 20 procedimientos disponibles</span>
        <a href={SERVICIOS_HREF} className="btn">Ver todos los tratamientos <Icon.arrow/></a>
      </div>
    </section>
  );
}

// Página completa de servicios (servicios.html)
// URLs de páginas de detalle por procedimiento (vacío = sin detalle aún)
const PROC_DETAIL_URLS = {
  'Lipo 360': 'servicio-lipo360.html',
};

function ServiciosFull() {
  const [tab, setTab] = React.useState('quirurgicos');
  const active = SERVICIOS[tab];
  return (
    <section id="servicios" className="vb-servicios container" style={{paddingTop: 'clamp(40px, 6vw, 80px)'}}>
      <div className="section-head">
        <div>
          <span className="eyebrow">Catálogo completo</span>
          <h2 className="serif">Todos nuestros <em>tratamientos</em>.</h2>
        </div>
        <p>
          Trabajamos dos grandes ramas. <b>Quirúrgicos</b> para transformaciones definitivas y
          <b> no quirúrgicos</b> para mantenimiento sin tiempo de recuperación.
          Toda primera consulta es evaluación personalizada.
        </p>
      </div>

      <div className="vb-tabs" role="tablist">
        {Object.entries(SERVICIOS).map(([key, s]) => (
          <button key={key} role="tab" aria-selected={tab===key}
            className="vb-tab" data-active={tab===key} onClick={() => setTab(key)}>
            <span className="vb-tab-num serif">{s.eyebrow}</span>
            <span className="vb-tab-label">{s.label}</span>
          </button>
        ))}
      </div>

      <p className="vb-servicios-summary">{active.summary}</p>

      <div className="vb-svc-lists">
        {active.groups.map(g => (
          <div key={g.title} className="vb-svc-list">
            <h3 className="serif">{g.title}</h3>
            <ul>
              {g.items.map(it => {
                const url = PROC_DETAIL_URLS[it.name];
                const hasDetail = !!url;
                const href = url || CONTACT_HREF;
                return (
                  <li key={it.name} data-has-detail={hasDetail}>
                    <a href={href} className="vb-svc-li-link" aria-label={`${hasDetail ? 'Ver detalle' : 'Consultar'} ${it.name}`}>
                      <div className="vb-svc-li-head">
                        <span className="serif vb-svc-li-name">{it.name}</span>
                        <span className="vb-svc-li-arrow">
                          <span className="vb-svc-li-icon"><Icon.arrow/></span>
                        </span>
                      </div>
                      <p>{it.desc}</p>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── PRODUCTOS ───────────────────────────────────────────────────────
const PRODUCTOS = [
  { name: 'Bloqueador SPF50+ Vie',       price: 'S/ 120', tag: 'Cuidado solar',  img: 'assets/productos/prod-bloqueador.jpg' },
  { name: 'Limpiador facial post-tx',    price: 'S/ 95',  tag: 'Skincare',        img: 'assets/productos/prod-limpiador.jpg' },
  { name: 'Faja postquirúrgica corta',   price: 'S/ 220', tag: 'Postoperatorio',  img: 'assets/productos/prod-faja.jpg' },
  { name: 'Faja larga compresión 360',   price: 'S/ 285', tag: 'Postoperatorio',  img: 'assets/productos/prod-faja-larga.jpg' },
  { name: 'Brasier postquirúrgico',      price: 'S/ 180', tag: 'Postoperatorio',  img: 'assets/productos/prod-brasier.jpg' },
  { name: 'Gafas protección post-blefaro', price: 'S/ 80', tag: 'Postoperatorio', img: 'assets/productos/prod-gafas.jpg' },
];

const PRODUCTOS_DESTACADOS = ['Faja larga compresión 360', 'Bloqueador SPF50+ Vie', 'Brasier postquirúrgico', 'Limpiador facial post-tx'];

function Productos() {
  const items = PRODUCTOS.filter(p => PRODUCTOS_DESTACADOS.includes(p.name));
  const revealRef = useReveal();
  return (
    <section id="productos" className="vb-productos container" ref={revealRef}>
      <div className="section-head">
        <div data-reveal>
          <span className="eyebrow">Productos destacados</span>
          <h2 className="serif">Cuidado que continúa <em>en casa.</em></h2>
        </div>
        <p data-reveal style={{'--delay':'120ms'}}>Una selección de los productos esenciales para tu recuperación y mantenimiento. Catálogo completo en nuestra tienda.</p>
      </div>
      <div className="vb-products-grid">
        {items.map((p, i) => (
          <article key={p.name} className="vb-product" data-reveal style={{'--delay': (i*100) + 'ms'}}>
            <div className="imgph vb-product-img" data-has-img="true"><img src={p.img} alt={p.name}/></div>
            <div className="vb-product-meta">
              <span className="vb-product-tag">{p.tag}</span>
              <h4 className="serif">{p.name}</h4>
              <div className="vb-product-foot">
                <span>{p.price}</span>
                <a className="vb-product-add" aria-label={'Reservar ' + p.name + ' por WhatsApp'} href={VB_WA('producto', p.name)} target="_blank" rel="noopener">+</a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="vb-section-cta" data-reveal>
        <span className="serif">Skincare, fajas y accesorios postoperatorios</span>
        <a href={PRODUCTOS_HREF} className="btn">Ver todos los productos <Icon.arrow/></a>
      </div>
    </section>
  );
}

function ProductCarousel({ list }) {
  const perPage = 3;
  const pages = [];
  for (let i = 0; i < list.length; i += perPage) pages.push(list.slice(i, i + perPage));
  const [page, setPage] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  React.useEffect(() => { setPage(0); }, [list.length]);
  React.useEffect(() => {
    if (paused || pages.length <= 1) return;
    const id = setInterval(() => setPage(p => (p + 1) % pages.length), 6500);
    return () => clearInterval(id);
  }, [paused, pages.length]);
  return (
    <div className="vb-pcar" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>
      <div className="vb-pcar-viewport">
        <div className="vb-pcar-track" style={{transform:`translateX(-${page*100}%)`}}>
          {pages.map((grp, gi) => (
            <div className="vb-pcar-page" key={gi}>
              {grp.map(p => (
                <article key={p.name} className="vb-product vb-product--lg">
                  <div className="imgph vb-product-img" data-has-img="true"><img src={p.img} alt={p.name}/></div>
                  <div className="vb-product-meta">
                    <span className="vb-product-tag">{p.tag}</span>
                    <h4 className="serif">{p.name}</h4>
                    <div className="vb-product-foot">
                      <span>{p.price}</span>
                      <button className="vb-product-add" aria-label="Agregar">+</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
      {pages.length > 1 && (
        <div className="vb-pcar-dots">
          {pages.map((_, i) => (
            <button key={i} className="vb-pcar-dot" data-active={i===page}
                    onClick={()=>setPage(i)} aria-label={`Página ${i+1}`}/>
          ))}
        </div>
      )}
    </div>
  );
}

function ProductosFull() {
  const cats = [...new Set(PRODUCTOS.map(p => p.tag))];
  const [filter, setFilter] = React.useState('Todos');
  const list = filter === 'Todos' ? PRODUCTOS : PRODUCTOS.filter(p => p.tag === filter);
  return (
    <section id="productos" className="vb-productos container" style={{paddingTop:'clamp(40px, 6vw, 80px)'}}>
      <div className="section-head">
        <div>
          <span className="eyebrow">Tienda</span>
          <h2 className="serif">Productos para tu <em>recuperación y cuidado.</em></h2>
        </div>
        <p>Seleccionamos cuidadosamente fajas, brasieres, skincare y accesorios para acompañar tu proceso. Pronto disponible compra online; por ahora reservamos por WhatsApp.</p>
      </div>

      <div className="vb-ba-tabs" style={{marginBottom:32}}>
        {['Todos', ...cats].map(c => (
          <button key={c} className="vb-ba-tab" data-active={filter===c} onClick={()=>setFilter(c)}>{c}</button>
        ))}
      </div>

      <ProductCarousel list={list} key={filter}/>

      <div className="vb-section-cta" style={{marginTop:64}}>
        <span className="serif">Tienda online próximamente</span>
        <a href={VB_WA('producto', 'catálogo de la tienda')} className="btn btn-gold">Reservar por WhatsApp <Icon.arrow/></a>
      </div>
    </section>
  );
}

// ─── NOSOTROS ────────────────────────────────────────────────────────
// Teaser slim para home — invita a la página completa de Nosotros
function NosotrosTeaser() {
  const revealRef = useReveal();
  return (
    <section className="vb-nosotros-teaser" ref={revealRef}>
      <div className="container vb-nt-grid">
        <div className="vb-nt-photo imgph" data-has-img="true" data-reveal="left">
          <img src="assets/doctor/dr-ortega.jpg" alt="Dr. David Ortega"/>
        </div>
        <div className="vb-nt-copy" data-reveal style={{'--delay':'150ms'}}>
          <span className="eyebrow">Nosotros</span>
          <h2 className="serif">
            Doce años perfeccionando <br/>
            <em>un mismo oficio.</em>
          </h2>
          <p>
            Vie Belle es la convicción de un solo cirujano y un equipo dedicado:
            que la estética debe respetar la singularidad de cada cuerpo y cada rostro.
          </p>
          <a href="nosotros.html" className="btn btn-gold">Conocer Vie Belle <Icon.arrow/></a>
        </div>
      </div>
    </section>
  );
}

function Nosotros({ showDoctor }) {
  const revealRef = useReveal();
  return (
    <section id="nosotros" className="vb-nosotros" ref={revealRef}>
      <div className="container vb-nosotros-grid">
        <div className="vb-nosotros-copy" data-reveal>
          <span className="eyebrow">Nosotros</span>
          <h2 className="serif">Doce años perfeccionando <em>un mismo oficio</em>: el equilibrio.</h2>
          <p>
            Vie Belle nació de una convicción simple — que la cirugía estética debe respetar
            la singularidad de cada rostro y cada cuerpo. Desde 2013 acompañamos a nuestros
            pacientes con un enfoque integral, ético y meticuloso.
          </p>
          <div className="vb-values">
            {[
              ['Seguridad',   'Quirófanos certificados, equipo médico calificado.'],
              ['Modernidad',  'Tecnología y técnicas de vanguardia internacional.'],
              ['Naturalidad', 'Resultados que se ven como tú, mejor.'],
              ['Elegancia',   'Una experiencia cuidada en cada detalle.'],
            ].map(([t, d], i) => (
              <div key={t} className="vb-value" data-reveal style={{'--delay': (i*120) + 'ms'}}>
                <h4 className="serif">{t}</h4>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
        <aside className="vb-team-sidebar" data-reveal="right" style={{'--delay':'200ms'}}>
          <span className="eyebrow">Equipo médico</span>
          <ul className="vb-team-list">
            {[
              ['Dr. David Ortega', 'Cirujano plástico — SAPS · ICBS', 'assets/doctor/dr-crop.jpg'],
              ['Dra. C. Rivas',    'Medicina estética facial',        'assets/clinica/estetica.jpg'],
              ['Lic. M. Quispe',   'Postoperatorio y faja-terapia',   'assets/equipo/team-3.svg'],
              ['Lic. A. Ríos',     'Cosmetología avanzada',           'assets/equipo/team-4.svg'],
            ].map(([n, r, img]) => (
              <li key={n}>
                <div className="imgph vb-team-avatar" data-has-img="true"><img src={img} alt={n}/></div>
                <div>
                  <strong className="serif">{n}</strong>
                  <span>{r}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="vb-awards">
            <span className="eyebrow">Reconocimientos</span>
            <ul>
              <li>Galardón pendiente · 01</li>
              <li>Galardón pendiente · 02</li>
              <li>Galardón pendiente · 03</li>
            </ul>
          </div>
        </aside>
      </div>

      {showDoctor && (
        <div className="vb-doctor-strip">
          <div className="container vb-doctor-grid">
            <div className="vb-doctor-photo">
              <img src="assets/doctor/dr-ortega.jpg" alt="Dr. David Ortega"/>
            </div>
            <div className="vb-doctor-quote">
              <span className="eyebrow">Cirujano de Sueños</span>
              <p className="serif">
                "Mi compromiso no es transformarte, es <em>ayudarte a reconocerte</em>
                en tu mejor versión."
              </p>
              <div className="vb-doctor-sign">
                <strong>Dr. David Ortega</strong>
                <span>Fundador · Vie Belle</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ─── ANTES / DESPUÉS ─────────────────────────────────────────────────
function Resultados() {
  const cases = [
    { name: 'Lipo 360',         slug: 'lipo360',     desc: 'Esculpido completo del tronco en una sola sesión.' },
    { name: 'Rinoplastia',      slug: 'rinoplastia', desc: 'Armonización del perfil nasal con técnica refinada.' },
    { name: 'Aumento mamario',  slug: 'mamario',     desc: 'Implantes anatómicos personalizados.' },
    { name: 'Blefaroplastia',   slug: 'blefaro',     desc: 'Rejuvenecimiento de párpados superior e inferior.' },
  ];
  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const ROTATE_MS = 5500;

  React.useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive(a => (a + 1) % cases.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [paused, cases.length]);

  const c = cases[active];
  const revealRef = useReveal();

  return (
    <section id="resultados" className="vb-resultados container" ref={revealRef}>
      <div className="section-head">
        <div data-reveal>
          <span className="eyebrow">Resultados reales</span>
          <h2 className="serif">Antes y después. <br/><em>Sin filtros, sin retoque.</em></h2>
        </div>
        <p data-reveal style={{'--delay':'120ms'}}>Una selección representativa de procedimientos realizados en Vie Belle. Cada caso es único; los resultados varían según anatomía, edad y cuidado postoperatorio.</p>
      </div>

      <div className="vb-ba-tabs">
        {cases.map((cc, i) => (
          <button key={cc.slug} data-active={active === i}
            onClick={() => { setActive(i); setPaused(false); }}
            className="vb-ba-tab">
            <span>{cc.name}</span>
            {active === i && !paused && (
              <span className="vb-ba-tab-progress" key={`p-${i}-${active}`} style={{animationDuration: ROTATE_MS+'ms'}}/>
            )}
          </button>
        ))}
      </div>

      <div className="vb-ba-pair"
           onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>
        <figure className="vb-ba-side vb-ba-side--before" data-reveal key={'b-'+c.slug}>
          <img src={`assets/antes-despues/${c.slug}-before.jpg`} alt={`${c.name} — antes`}/>
          <figcaption><span className="vb-ba-chip">Antes</span></figcaption>
        </figure>
        <div className="vb-ba-divider" aria-hidden="true">
          <span className="serif">{c.name}</span>
          <Icon.arrow/>
        </div>
        <figure className="vb-ba-side vb-ba-side--after" data-reveal style={{'--delay':'220ms'}} key={'a-'+c.slug}>
          <img src={`assets/antes-despues/${c.slug}-after.jpg`} alt={`${c.name} — después`}/>
          <figcaption><span className="vb-ba-chip vb-ba-chip--after">Después</span></figcaption>
        </figure>
      </div>

      <div className="vb-ba-foot">
        <p className="vb-ba-case-desc">{c.desc}</p>
        <p className="vb-ba-disclaimer">* Imágenes referenciales. La galería real se publicará con consentimiento expreso de cada paciente.</p>
      </div>
    </section>
  );
}

// ─── TESTIMONIOS ─────────────────────────────────────────────────────
const TESTIMONIES = [
  { name: 'Valeria S.',  age: 23, tx: 'Rinoplastia',     quote: 'Me sentí escuchada desde la primera consulta. El resultado se ve como yo, solo que más libre.' },
  { name: 'Mariana L.',  age: 28, tx: 'Lipo 360',        quote: 'El equipo me acompañó en cada paso. A los 3 meses ya estaba de vuelta haciendo deporte.' },
  { name: 'Camila R.',   age: 31, tx: 'Botox + Á. Hial.',quote: 'No quería verme operada. Vie Belle entiende el equilibrio entre estética y naturalidad.' },
];

function Testimonios() {
  return (
    <section className="vb-testimonios">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Pacientes</span>
            <h2 className="serif">Historias que cuentan <em>más que cifras.</em></h2>
          </div>
        </div>
        <div className="vb-testi-grid">
          {TESTIMONIES.map(t => (
            <figure key={t.name} className="vb-testi">
              <blockquote className="serif">"{t.quote}"</blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                <span>{t.age} años · {t.tx}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACTO ────────────────────────────────────────────────────────
function Contacto() {
  const [form, setForm] = React.useState({ name: '', email: '', phone: '', tx: '', message: '' });
  const [sent, setSent] = React.useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); };
  return (
    <section id="contacto" className="vb-contacto">
      <div className="container vb-contacto-grid">
        <div className="vb-contacto-copy">
          <span className="eyebrow">Hablemos</span>
          <h2 className="serif">Tu primera consulta es <em>conversación,</em><br/>no compromiso.</h2>
          <p>Cuéntanos qué tienes en mente. Nuestro equipo te responde en menos de 24h hábiles.</p>

          <ul className="vb-contacto-info">
            <li><Icon.pin/> <span>{VB_CONFIG.DIRECCION_LINEA1} <br/>{VB_CONFIG.DIRECCION_LINEA2}</span></li>
            <li><Icon.phone/> <span>{VB_CONFIG.TELEFONO_DISPLAY}</span></li>
            <li><Icon.mail/> <span>{VB_CONFIG.CONTACTO_EMAIL}</span></li>
            <li><Icon.ig/> <a href={VB_CONFIG.INSTAGRAM_URL} target="_blank" rel="noopener">{VB_CONFIG.INSTAGRAM_HANDLE}</a></li>
          </ul>

          <a href={VB_WA()} className="btn btn-gold vb-wa-cta">
            <Icon.whatsapp/> Escribir por WhatsApp
          </a>
        </div>

        <form className="vb-form" onSubmit={submit}>
          {sent ? (
            <div className="vb-form-success">
              <h3 className="serif">Mensaje enviado ✓</h3>
              <p>Te contactaremos en menos de 24 horas hábiles.</p>
            </div>
          ) : (
            <>
              <label>
                <span>Nombre completo</span>
                <input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Tu nombre"/>
              </label>
              <label>
                <span>Email *</span>
                <input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="tu@correo.com"/>
              </label>
              <label>
                <span>Celular</span>
                <input type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+51 ..."/>
              </label>
              <label>
                <span>Tratamiento de interés</span>
                <select value={form.tx} onChange={e=>setForm({...form,tx:e.target.value})}>
                  <option value="">Selecciona uno</option>
                  <option>Lipo 360 / LipoFast</option>
                  <option>Mamas (aumento / reducción / pexia)</option>
                  <option>Rinoplastia</option>
                  <option>Blefaroplastia / Lifting</option>
                  <option>Botox / Ácido hialurónico</option>
                  <option>Otro</option>
                </select>
              </label>
              <label className="vb-form-msg">
                <span>Mensaje</span>
                <textarea rows="3" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Cuéntanos brevemente"/>
              </label>
              <label className="vb-form-consent">
                <input type="checkbox" required defaultChecked/>
                <span>Acepto recibir información de Vie Belle por correo.</span>
              </label>
              <button type="submit" className="btn btn-gold">Enviar mensaje <Icon.arrow/></button>
            </>
          )}
        </form>
      </div>

      <div className="vb-map container">
        <div className="vb-map-frame imgph">
          <div className="vb-map-pin">
            <Icon.pin/> <strong>Vie Belle</strong><br/>
            <small>Comandante Jiménez 178, Magdalena del Mar</small>
          </div>
          MAPA INTERACTIVO · GOOGLE MAPS EMBED
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="vb-footer">
      <div className="container vb-footer-grid">
        <div className="vb-footer-brand">
          <LogoLockup small />
          <p className="serif">No solo es ciencia, <br/><em>es un arte.</em></p>
        </div>
        <div>
          <span className="eyebrow">Sitio</span>
          <ul>{NAV_ITEMS.map(n => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}</ul>
        </div>
        <div>
          <span className="eyebrow">Contacto</span>
          <ul>
            <li>Comandante Jiménez 178</li>
            <li>{VB_CONFIG.DIRECCION_LINEA2}</li>
            <li>{VB_CONFIG.TELEFONO_DISPLAY}</li>
            <li>{VB_CONFIG.CONTACTO_EMAIL}</li>
          </ul>
        </div>
        <div>
          <span className="eyebrow">Newsletter</span>
          <p>Tips, promociones y nuevos tratamientos.</p>
          <form className="vb-footer-news" onSubmit={(e)=>{e.preventDefault();e.currentTarget.reset();alert('Gracias por suscribirte.');}}>
            <input type="email" required placeholder="tu@correo.com"/>
            <button type="submit"><Icon.arrow/></button>
          </form>
        </div>
      </div>
      <div className="container vb-footer-bottom">
        <span>© 2026 Vie Belle. Todos los derechos reservados.</span>
        <span>Cirugía y medicina estética · Lima, Perú</span>
        <span className="vb-footer-credit">Desarrollado por Datasuyo</span>
      </div>
    </footer>
  );
}

// ─── FLOATING WHATSAPP ───────────────────────────────────────────────
function WhatsAppFloat() {
  return (
    <a href={VB_WA()} className="vb-wa-float" aria-label="WhatsApp">
      <Icon.whatsapp/>
    </a>
  );
}

Object.assign(window, { Nav, Hero, ValuesMarquee, Servicios, ServiciosFull, Productos, ProductosFull, Nosotros, NosotrosTeaser, Resultados, Testimonios, Contacto, Footer, WhatsAppFloat });
