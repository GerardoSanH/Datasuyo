// Vie Belle — motion utilities (scroll-listener based; works in any iframe)

function useReveal() {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const getNodes = () => [...el.querySelectorAll('[data-reveal]:not([data-visible])')];
    const check = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const nodes = getNodes();
      nodes.forEach(n => {
        const r = n.getBoundingClientRect();
        if (r.top < vh - 40 && r.bottom > 0) {
          n.setAttribute('data-visible', 'true');
        }
      });
      return getNodes().length > 0;
    };
    // Run check synchronously first to catch above-fold elements before paint;
    // then a few rAFs to catch late-rendered children.
    check();
    let frames = 0;
    const loop = () => {
      const remaining = check();
      if (++frames < 6 && remaining) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    // Also re-check after fonts settle & images load
    setTimeout(check, 100);
    setTimeout(check, 400);

    const onScroll = () => check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    document.addEventListener('scroll', onScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('scroll', onScroll, { capture: true });
    };
  }, []);
  return ref;
}

function Counter({ to, suffix = '', prefix = '', duration = 1400 }) {
  const ref = React.useRef(null);
  const [val, setVal] = React.useState(0);
  const started = React.useRef(false);
  React.useEffect(() => {
    const target = +String(to).replace(/[^\d.]/g, '');
    const start = () => {
      if (started.current) return;
      started.current = true;
      const t0 = performance.now();
      const ease = (t) => 1 - Math.pow(1 - t, 3);
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / duration);
        setVal(Math.round(target * ease(p)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const check = () => {
      const el = ref.current;
      if (!el || started.current) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (r.top < vh - 20 && r.bottom > 0) start();
    };
    requestAnimationFrame(check);
    window.addEventListener('scroll', check, { passive: true });
    document.addEventListener('scroll', check, { passive: true, capture: true });
    // Fallback: si por cualquier razón no se dispara, mostrar el valor final
    const fallback = setTimeout(() => start(), 1600);
    return () => {
      window.removeEventListener('scroll', check);
      document.removeEventListener('scroll', check, { capture: true });
      clearTimeout(fallback);
    };
  }, [to, duration]);
  return <span ref={ref}>{prefix}{val.toLocaleString('es-PE')}{suffix}</span>;
}

function Marquee({ items, gap = 60 }) {
  const repeated = [...items, ...items, ...items];
  return (
    <div className="vb-marquee" aria-hidden="true">
      <div className="vb-marquee-track" style={{'--gap': gap + 'px'}}>
        {repeated.map((it, i) => (
          <span key={i} className="vb-marquee-item">{it}</span>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { useReveal, Counter, Marquee });
