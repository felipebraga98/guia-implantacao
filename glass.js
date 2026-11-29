/* LIQUID GLASS — Suporte WhatsMenu
   1) luzes que flutuam no fundo;
   2) reflexo de luz que segue o mouse em cima do vidro;
   3) lente nas bordas do vidro (só Chrome/Edge, que suportam filtro SVG no backdrop-filter). */
(function () {
  if (window.__lgGlass) return; window.__lgGlass = true;
  var semMov = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var semTransp = window.matchMedia && matchMedia('(prefers-reduced-transparency: reduce)').matches;

  function inicia() {
    // 1) luzes do fundo
    if (!document.querySelector('.lg-fundo')) {
      var f = document.createElement('div'); f.className = 'lg-fundo'; f.setAttribute('aria-hidden', 'true');
      f.innerHTML = '<i></i><i></i><i></i><i></i>';
      document.body.insertBefore(f, document.body.firstChild);
    }

    // 3) lente nas bordas (mapa de deslocamento gerado aqui mesmo, sem arquivo extra)
    var brands = (navigator.userAgentData && navigator.userAgentData.brands) || [];
    var chromium = brands.some(function (b) { return /Chromium/.test(b.brand); });
    if (chromium && !semTransp) {
      try {
        var N = 128, cv = document.createElement('canvas'); cv.width = cv.height = N;
        var cx = cv.getContext('2d'), img = cx.createImageData(N, N), d = img.data, borda = 0.16;
        for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
          var u = (x + .5) / N, v = (y + .5) / N;
          var dl = u, dr = 1 - u, dt = v, db = 1 - v;
          var nx = 0, ny = 0, s = 0, m = Math.min(dl, dr, dt, db);
          if (m < borda) {
            s = Math.pow(1 - m / borda, 2.2);
            // direção: para dentro, a partir das bordas mais próximas (cantos combinam as duas)
            var wx = Math.max(0, 1 - Math.min(dl, dr) / borda), wy = Math.max(0, 1 - Math.min(dt, db) / borda);
            nx = (dl < dr ? 1 : -1) * wx; ny = (dt < db ? 1 : -1) * wy;
            var len = Math.hypot(nx, ny) || 1; nx /= len; ny /= len;
          }
          var i = (y * N + x) * 4;
          d[i] = 128 + 127 * s * nx; d[i + 1] = 128 + 127 * s * ny; d[i + 2] = 128; d[i + 3] = 255;
        }
        cx.putImageData(img, 0, 0);
        var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('aria-hidden', 'true');
        svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
        svg.innerHTML = '<filter id="lg-lente" x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB">' +
          '<feImage href="' + cv.toDataURL() + '" x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="mapa"/>' +
          '<feDisplacementMap in="SourceGraphic" in2="mapa" scale="0.09" xChannelSelector="R" yChannelSelector="G"/></filter>';
        document.body.appendChild(svg);
        document.documentElement.classList.add('lg-lente');
      } catch (e) {}
    }

    // 2) reflexo que segue o mouse
    if (semMov) return;
    var SEL = '.hs-tile,.card,section.card,dialog,nav.steps a,nav.steps details.flow>summary,#iawm-btn,#rq-btn,#vz-b';
    var alvo = null, px = 0, py = 0, pend = false;
    function pinta() {
      pend = false; if (!alvo) return;
      var r = alvo.getBoundingClientRect();
      alvo.style.setProperty('--mx', (px - r.left) + 'px');
      alvo.style.setProperty('--my', (py - r.top) + 'px');
    }
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var el = e.target && e.target.closest ? e.target.closest(SEL) : null;
      if (alvo && alvo !== el) { alvo.style.removeProperty('--mx'); alvo.style.removeProperty('--my'); }
      alvo = el; px = e.clientX; py = e.clientY;
      if (alvo && !pend) { pend = true; requestAnimationFrame(pinta); }
    }, { passive: true });
    document.addEventListener('pointerleave', function () { if (alvo) { alvo.style.removeProperty('--mx'); alvo.style.removeProperty('--my'); alvo = null; } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
})();
