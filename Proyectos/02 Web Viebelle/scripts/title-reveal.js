/* Vie Belle — Title reveal: los títulos grandes se revelan palabra por
   palabra (deslizamiento enmascarado) al entrar en pantalla.
   Nota: no depende de IntersectionObserver (falla en iframes anidados /
   transformados); usa chequeo manual contra el viewport local. */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var SKIP = '.vb-nav, .vb-nav-mobile, .vb-footer, footer, .vb-lightbox, .vb-form, .lux-hero';
  var pending = [];

  function splitEl(el) {
    if (el.dataset.trDone) return;
    el.dataset.trDone = '1';
    var idx = 0;
    function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
        if (ch.nodeType === 3) {
          if (!ch.textContent.trim()) return;
          var frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            var o = document.createElement('span');
            o.className = 'tr-w';
            var i = document.createElement('span');
            i.className = 'tr-i';
            i.style.transitionDelay = (idx++ * 45) + 'ms';
            i.textContent = p;
            o.appendChild(i);
            frag.appendChild(o);
          });
          node.replaceChild(frag, ch);
        } else if (ch.nodeType === 1 && ch.tagName !== 'BR') {
          walk(ch);
        }
      });
    }
    walk(el);
    pending.push(el);
  }

  function inLocalViewport(el) {
    var r = el.getBoundingClientRect();
    if (!r.width && !r.height) return false;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    // visible si al menos ~40px (o su totalidad) asoma en el viewport local
    var top = Math.max(r.top, 0), bottom = Math.min(r.bottom, vh);
    return bottom - top >= Math.min(40, r.height * 0.5);
  }

  var lastCheck = 0;
  function check() {
    for (var i = pending.length - 1; i >= 0; i--) {
      if (inLocalViewport(pending[i])) {
        pending[i].classList.add('tr-in');
        pending.splice(i, 1);
      }
    }
  }
  function requestCheck() {
    // sin rAF: en iframes anidados/transformados puede no ejecutarse nunca
    var now = Date.now();
    if (now - lastCheck < 80) return;
    lastCheck = now;
    check();
  }

  window.addEventListener('scroll', requestCheck, { passive: true });
  window.addEventListener('resize', requestCheck, { passive: true });
  document.addEventListener('scroll', requestCheck, { passive: true, capture: true });

  function scan() {
    document.querySelectorAll('h1, h2').forEach(function (el) {
      if (el.dataset.trDone) return;
      if (el.closest(SKIP)) return;
      if (!el.textContent.trim()) return;
      splitEl(el);
    });
    requestCheck();
  }

  // Las páginas montan con React (a veces tarde): observar el DOM.
  var mo = new MutationObserver(function () { scheduleScan(); });
  var scanTimer = null;
  function scheduleScan() {
    if (scanTimer) return;
    scanTimer = setTimeout(function () { scanTimer = null; scan(); }, 250);
  }
  function start() {
    scan();
    mo.observe(document.body, { childList: true, subtree: true });
    // chequeo periódico de respaldo (posiciones cambian sin evento scroll)
    setInterval(check, 500);
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
