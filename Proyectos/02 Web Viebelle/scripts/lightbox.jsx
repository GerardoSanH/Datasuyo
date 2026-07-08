// Vie Belle — small UI components: image rotator + lightbox modal

// CardImageRotator: cycles through an array of image srcs every `interval` ms,
// with a smooth crossfade. Pauses on hover. Clicking opens the lightbox.
function CardImageRotator({ images, alt, interval = 3500, onOpen }) {
  const [idx, setIdx] = React.useState(0);
  const [hover, setHover] = React.useState(false);

  React.useEffect(() => {
    if (hover) return;
    const id = setInterval(() => setIdx(i => (i + 1) % images.length), interval);
    return () => clearInterval(id);
  }, [hover, interval, images.length]);

  return (
    <div className="vb-rotator imgph" data-has-img="true"
         onMouseEnter={() => setHover(true)}
         onMouseLeave={() => setHover(false)}
         onClick={() => onOpen && onOpen(images, idx, alt)}
         role="button" tabIndex={0}
         onKeyDown={(e) => { if (e.key === 'Enter') onOpen && onOpen(images, idx, alt); }}>
      {images.map((src, i) => (
        <img key={src}
             src={src}
             alt={alt}
             className="vb-rotator-img"
             data-active={i === idx}/>
      ))}
      <span className="vb-rotator-zoom" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M3 8V3h5M21 8V3h-5M3 16v5h5M21 16v5h-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      </span>
      <span className="vb-rotator-dots" aria-hidden="true">
        {images.map((_, i) => (
          <span key={i} data-active={i === idx}/>
        ))}
      </span>
    </div>
  );
}

// Lightbox: full-screen image viewer with prev/next/close, keyboard nav.
function Lightbox({ images, index, alt, onClose }) {
  const [i, setI] = React.useState(index);
  React.useEffect(() => { setI(index); }, [index]);
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setI(v => (v + 1) % images.length);
      if (e.key === 'ArrowLeft')  setI(v => (v - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [images.length, onClose]);

  if (!images || !images.length) return null;
  return (
    <div className="vb-lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <button className="vb-lb-close" onClick={onClose} aria-label="Cerrar">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      </button>
      {images.length > 1 && (
        <>
          <button className="vb-lb-nav vb-lb-prev" aria-label="Anterior"
                  onClick={(e)=>{e.stopPropagation(); setI(v => (v - 1 + images.length) % images.length);}}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="vb-lb-nav vb-lb-next" aria-label="Siguiente"
                  onClick={(e)=>{e.stopPropagation(); setI(v => (v + 1) % images.length);}}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </>
      )}
      <figure className="vb-lb-figure" onClick={(e)=>e.stopPropagation()}>
        <img src={images[i]} alt={alt}/>
        <figcaption>
          <span className="serif">{alt}</span>
          {images.length > 1 && <span className="vb-lb-count">{i+1} / {images.length}</span>}
        </figcaption>
      </figure>
    </div>
  );
}

// Provider hook — single Lightbox instance per page
function useLightbox() {
  const [state, setState] = React.useState(null);
  const open = (images, idx, alt) => setState({ images, idx, alt });
  const close = () => setState(null);
  const node = state ? <Lightbox images={state.images} index={state.idx} alt={state.alt} onClose={close}/> : null;
  return { open, node };
}

Object.assign(window, { CardImageRotator, Lightbox, useLightbox });
