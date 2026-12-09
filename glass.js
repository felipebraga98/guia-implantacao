/* LIQUID GLASS — Suporte WhatsMenu
   1) fundo com luzes (parado, para não pesar);
   2) reflexo de luz que segue o mouse só nos botões e atalhos pequenos;
   3) modo leve automático em computadores mais fracos. */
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
    document.documentElement.classList.add('lg-ok');

    // 3) modo leve: computadores com pouca memória/processador ficam sem desfoque (bem mais rápido).
    //    Para forçar: abrir a página com ?leve=1 (liga) ou ?leve=0 (desliga); fica lembrado neste navegador.
    try {
      var q = (location.search.match(/[?&]leve=(0|1)/) || [])[1];
      if (q) localStorage.setItem('lg-leve', q);
      var pref = localStorage.getItem('lg-leve');
    } catch (e) {}
    var fraco = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    if (pref === '1' || (pref !== '0' && fraco) || semTransp) document.documentElement.classList.add('lg-leve');

    // 2) reflexo que segue o mouse
    if (semMov || document.documentElement.classList.contains('lg-leve')) return;
    var SEL = '.hs-tile,nav.steps a,nav.steps details.flow>summary,#iawm-btn,#rq-btn,#vz-b,.cb-item';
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
