/* AVISO DE CLIENTE TRANSFERIDO (TousChat → guia)
   Quando a TousChat avisa (webhook) que uma conversa foi transferida para a equipe, todas as páginas do guia
   abertas mostram um cartão com som: "Cliente transferido para Implantação: Fulano".
   Só funciona para quem está logado. O cartão some quando alguém da mesma máquina clica em OK. */
(function () {
  if (window.__wmTransf) return; window.__wmTransf = true;
  var API = '/api/agendamento', INTERVALO = 20000;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function token() { return ls('impl-token') || ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var tabId = Math.random().toString(36).slice(2), ativos = {}, ctx = null;

  var css = document.createElement('style');
  css.textContent =
    '#wm-tr{position:fixed;right:16px;top:16px;z-index:2147481000;display:flex;flex-direction:column;gap:10px;width:min(360px,calc(100vw - 32px))}' +
    '#wm-tr .tr{background:#0f3b22;color:#fff;border-radius:16px;padding:14px 16px;box-shadow:0 12px 32px rgba(0,0,0,.3);border-left:6px solid #ffd23f;font:14px/1.45 "Figtree","Segoe UI",system-ui,sans-serif;animation:wmtr .35s ease}' +
    '#wm-tr .tr b{display:block;font-size:.95rem;margin-bottom:2px}' +
    '#wm-tr .tr .dt{opacity:.85;font-size:.82rem}' +
    '#wm-tr .tr .ac{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}' +
    '#wm-tr .tr a,#wm-tr .tr button{font:700 .82rem "Figtree","Segoe UI",system-ui,sans-serif;border:0;border-radius:999px;padding:7px 14px;cursor:pointer;text-decoration:none}' +
    '#wm-tr .tr a{background:#ffd23f;color:#14251b}#wm-tr .tr button{background:rgba(255,255,255,.15);color:#fff}' +
    '#wm-tr .tr a:focus-visible,#wm-tr .tr button:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '@keyframes wmtr{from{transform:translateY(-10px);opacity:0}to{transform:none;opacity:1}}' +
    '@media (prefers-reduced-motion:reduce){#wm-tr .tr{animation:none}}';
  document.head.appendChild(css);

  function caixa() { var b = document.getElementById('wm-tr'); if (!b) { b = document.createElement('div'); b.id = 'wm-tr'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Clientes transferidos'); b.setAttribute('aria-live', 'polite'); document.body.appendChild(b); } return b; }
  function vistos() { try { return JSON.parse(ls('wm-tr-vistos') || '[]'); } catch (e) { return []; } }
  function marcaVisto(id) { var v = vistos().filter(function (x) { return x !== id; }); v.unshift(id); ls('wm-tr-vistos', JSON.stringify(v.slice(0, 200))); }

  // só uma aba toca o som (a "líder"), para não tocar várias vezes
  function souLider() {
    var agora = Date.now(), l = null; try { l = JSON.parse(ls('wm-tr-lider') || 'null'); } catch (e) {}
    if (!l || l.id === tabId || agora - l.t > 30000) { ls('wm-tr-lider', JSON.stringify({ id: tabId, t: agora })); return true; }
    return false;
  }
  function bip() {
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    [0, 0.18, 0.36].forEach(function (t, i) {
      var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = [880, 1175, 1568][i];
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t); g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.16);
      o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.18);
    });
  }
  function texto(e) { return 'Cliente transferido' + (e.departamento ? ' para ' + e.departamento : '') + ': ' + (e.nome || e.telefone || 'novo atendimento'); }
  function mostra(e) {
    if (ativos[e.id] || vistos().indexOf(e.id) >= 0) return;
    ativos[e.id] = true;
    var d = document.createElement('div'); d.className = 'tr'; d.dataset.id = e.id;
    var hora = new Date(e.quando).toLocaleTimeString('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' });
    d.innerHTML = '<b>📲 ' + esc(texto(e)) + '</b><div class="dt">' + esc([e.telefone, e.atendente ? 'para ' + e.atendente : '', hora].filter(Boolean).join(' · ')) + '</div>' +
      '<div class="ac"><a href="https://app.tous.chat/" target="_blank" rel="noopener">Abrir TousChat</a><button type="button">OK</button></div>';
    d.querySelector('button').onclick = function () { marcaVisto(e.id); delete ativos[e.id]; d.remove(); };
    caixa().prepend(d);
    if (souLider()) {
      bip();
      try { if ('Notification' in window && Notification.permission === 'granted') { var n = new Notification('📲 ' + texto(e), { body: [e.telefone, e.atendente].filter(Boolean).join(' · '), tag: 'wm-tr-' + e.id }); n.onclick = function () { window.focus(); n.close(); }; } } catch (x) {}
    }
  }
  // limpa cartões que outra aba já marcou como vistos
  window.addEventListener('storage', function (ev) {
    if (ev.key !== 'wm-tr-vistos') return; var v = vistos();
    document.querySelectorAll('#wm-tr .tr').forEach(function (d) { if (v.indexOf(d.dataset.id) >= 0) { delete ativos[d.dataset.id]; d.remove(); } });
  });

  var desde = Number(ls('wm-tr-desde')) || (Date.now() - 15 * 60e3), parado = false;
  async function busca() {
    if (parado || !token()) return;
    try {
      var r = await fetch(API + '?acao=touschat-eventos&desde=' + desde, { headers: { Authorization: 'Bearer ' + token() }, cache: 'no-store' });
      if (r.status === 401 || r.status === 403) { parado = true; return; }
      var j = await r.json(); if (!j || j.ativo === false) return;
      (j.eventos || []).slice().reverse().forEach(mostra);
      // guarda até onde já viu (com folga de 10 min para os cartões não lidos continuarem aparecendo ao trocar de página)
      desde = Math.max(desde, (j.agora || Date.now()) - 10 * 60e3); ls('wm-tr-desde', String(desde));
    } catch (e) {}
  }
  function inicia() { busca(); setInterval(function () { if (!document.hidden || souLider()) busca(); }, INTERVALO); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
})();
