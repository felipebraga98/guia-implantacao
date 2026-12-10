/* AVISO DE CLIENTE TRANSFERIDO (TousChat → guia)
   Quando a TousChat avisa (webhook) que uma conversa foi transferida para a equipe, todas as páginas do guia
   abertas mostram um cartão com som: "Cliente transferido para Implantação: Fulano".
   Só funciona para quem está logado. O cartão some quando alguém da mesma máquina clica em OK. */
(function () {
  if (window.__wmTransf) return; window.__wmTransf = true;
  var API = '/api/agendamento', INTERVALO = 30000;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function token() { return ls('impl-token') || ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var tabId = Math.random().toString(36).slice(2), ativos = {}, ctx = null;

  var css = document.createElement('style');
  css.textContent =
    '#wm-tr{position:fixed;right:16px;top:62px;z-index:2147481000;display:flex;flex-direction:column;gap:10px;width:min(360px,calc(100vw - 32px))}' +
    '#wm-tr .tr{background:#0f3b22;color:#fff;border-radius:16px;padding:14px 16px;box-shadow:0 12px 32px rgba(0,0,0,.3);border-left:6px solid #ffd23f;font:14px/1.45 "Figtree","Segoe UI",system-ui,sans-serif;animation:wmtr .35s ease}' +
    '#wm-tr .tr b{display:block;font-size:.95rem;margin-bottom:2px}' +
    '#wm-tr .tr .dt{opacity:.85;font-size:.82rem}' +
    '#wm-tr .tr .ac{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}' +
    '#wm-tr .tr a,#wm-tr .tr button{font:700 .82rem "Figtree","Segoe UI",system-ui,sans-serif;border:0;border-radius:999px;padding:7px 14px;cursor:pointer;text-decoration:none}' +
    '#wm-tr .tr a{background:#ffd23f;color:#14251b}#wm-tr .tr button{background:rgba(255,255,255,.15);color:#fff}' +
    '#wm-tr .tr a:focus-visible,#wm-tr .tr button:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '#wm-tr .fc{margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.1);font-size:.82rem}' +
    '#wm-tr .fc p{margin:0 0 4px}#wm-tr .fc p:last-child{margin:0}#wm-tr .fc .tg{display:inline-block;font-weight:700;font-size:.72rem;padding:1px 8px;border-radius:999px;background:#ffd23f;color:#14251b;margin-right:4px}' +
    '#wm-tr .fc .tg.cz{background:rgba(255,255,255,.25);color:#fff}#wm-tr .fc .tg.vm{background:#ffb4a8;color:#4a0d05}' +
    '#wm-tr .fc a.lk{background:none;color:#ffd23f;padding:0;border-radius:0;text-decoration:underline;font:700 .8rem "Figtree","Segoe UI",system-ui,sans-serif}' +
    '#wm-eu{position:fixed;right:16px;top:14px;z-index:2147480000;display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.92);color:#14251b;border:1px solid rgba(15,59,34,.15);border-radius:999px;padding:6px 8px 6px 12px;font:700 13px/1 "Figtree","Segoe UI",system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.12)}' +
    '#wm-eu .adm{font-size:10px;background:#0f3b22;color:#ffd23f;border-radius:999px;padding:3px 7px}' +
    '#wm-eu a.pv{font:700 12px "Figtree","Segoe UI",system-ui,sans-serif;text-decoration:none;background:#eef2ef;color:#14251b;border-radius:999px;padding:5px 10px}' +
    '#wm-eu a.pv.tem{background:#ffd23f;animation:wmPv 1.6s ease-in-out 3}@keyframes wmPv{50%{box-shadow:0 0 0 5px rgba(255,210,63,.45)}}' +
    '#wm-eu button{font:700 12px "Figtree","Segoe UI",system-ui,sans-serif;border:0;background:#eef2ef;color:#14251b;border-radius:999px;padding:5px 10px;cursor:pointer}' +
    '#wm-tr .tr.al{background:#5a3b00;border-left-color:#ffd23f}' +
    '@media (max-width:600px){#wm-eu{top:auto;bottom:12px;right:12px}#wm-tr{top:16px}}' +
    '@media print{#wm-eu,#wm-tr{display:none}}' +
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
    var link = /^https:\/\/app\.tous\.chat\//.test(e.link || '') ? e.link : 'https://app.tous.chat/';
    d.innerHTML = '<b>📲 ' + esc(texto(e)) + '</b><div class="dt">' + esc([e.telefoneFmt || e.telefone, e.deDepartamento ? 'veio de ' + e.deDepartamento : '', e.atendente ? 'para ' + e.atendente : '', e.protocolo ? 'nº ' + e.protocolo : '', hora].filter(Boolean).join(' · ')) + '</div>' +
      '<div class="ac"><a href="' + esc(link) + '" target="_blank" rel="noopener">' + (e.link ? 'Abrir atendimento' : 'Abrir TousChat') + '</a><button type="button">OK</button></div>';
    d.querySelector('button').onclick = function () { marcaVisto(e.id); delete ativos[e.id]; d.remove(); };
    caixa().prepend(d);
    if (e.telefone) ficha(e, d);
    if (souLider()) {
      bip();
      try { if ('Notification' in window && Notification.permission === 'granted') { var n = new Notification('📲 ' + texto(e), { body: [e.telefone, e.atendente].filter(Boolean).join(' · '), tag: 'wm-tr-' + e.id }); n.onclick = function () { window.focus(); n.close(); }; } } catch (x) {}
    }
  }
  // ficha do cliente: agendamentos e Carteira de Implantação com o mesmo telefone
  var ROT = { pendente: 'reservando', aguardando: 'agendado', atendido: 'atendido', pendencias: 'com pendências', 'nao-atendeu': 'não atendeu', cancelado: 'cancelado' };
  async function ficha(e, d) {
    try {
      var r = await fetch(API + '?acao=touschat-ficha&tel=' + encodeURIComponent(e.telefone), { headers: { Authorization: 'Bearer ' + token() }, cache: 'no-store' });
      if (!r.ok) return; var j = await r.json(); var h = '';
      (j.reservas || []).slice(0, 2).forEach(function (x, i) {
        var cls = x.status === 'nao-atendeu' || x.status === 'cancelado' ? 'vm' : x.futuro ? '' : 'cz';
        h += '<p><span class="tg ' + cls + '">' + esc(x.futuro && x.status === 'aguardando' ? 'Agendado' : (ROT[x.status] || x.status)) + '</span>' +
          esc(x.rotulo + ' ' + x.hora + (x.consultor ? ' · ' + x.consultor : '')) +
          ' · <a class="lk" href="agendamentos.html#abrir=' + encodeURIComponent(x.id) + '">abrir</a></p>';
      });
      (j.carteira || []).slice(0, 1).forEach(function (x) {
        h += '<p><span class="tg cz">Carteira</span>' + esc(x.status || 'sem status') + (x.falta ? ' · falta: ' + esc(x.falta) : '') + ' · <a class="lk" href="clientes-implantacao.html">ver</a></p>';
      });
      if (!h) h = '<p>Sem agendamento nem cadastro na Carteira com esse telefone.</p>';
      var fc = document.createElement('div'); fc.className = 'fc'; fc.innerHTML = h;
      var ac = d.querySelector('.ac'); d.insertBefore(fc, ac);
    } catch (x) {}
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
  // ===== usuário logado (aparece em todas as páginas) =====
  async function mostraEu() {
    if (!token() || document.getElementById('wm-eu')) return;
    try {
      var r = await fetch('/api/implantacao?acao=eu', { headers: { Authorization: 'Bearer ' + token() }, cache: 'no-store' });
      if (!r.ok) return; var eu = await r.json(); if (!eu || !(eu.nome || eu.usuario)) return;
      var b = document.createElement('div'); b.id = 'wm-eu'; b.setAttribute('aria-label', 'Usuário logado');
      b.innerHTML = '<span>👤 ' + esc(eu.nome || eu.usuario) + '</span>' + (eu.admin ? '<span class="adm">ADM</span>' : '') + '<button type="button" title="Sair do guia">Sair</button>';
      // provas da equipe: o selo mostra quantas a pessoa tem para fazer
      try {
        var pr = await fetch('/api/provas?acao=pendentes', { headers: { Authorization: 'Bearer ' + token() }, cache: 'no-store' });
        if (pr.ok) { var pj = await pr.json(); var n = (+pj.pendentes || 0) + (+pj.resultados || 0);
          if (!(+pj.total > 0)) throw 0; // só mostra o botão Provas para quem tem prova enviada
          var a = document.createElement('a'); a.href = 'provas.html'; a.className = 'pv' + (n ? ' tem' : ''); a.title = n ? 'Você tem ' + n + ' prova(s) ou resultado(s) novo(s)' : 'Minhas provas';
          a.textContent = '📝 Provas' + (n ? ' (' + n + ')' : ''); b.insertBefore(a, b.querySelector('button')); }
      } catch (e) {}
      b.querySelector('button').onclick = async function () {
        try { await fetch('/api/implantacao?acao=sair', { method: 'POST', headers: { Authorization: 'Bearer ' + token() } }); } catch (e) {}
        ls('impl-token', null); location.href = 'index.html';
      };
      document.body.appendChild(b);
    } catch (e) {}
  }

  // ===== alarmes "chamar o cliente": cada pessoa só é avisada dos alarmes que ela mesma criou =====
  var alAtivos = {}, alUltimoBip = 0;
  function waLink(t) { var d = String(t || '').replace(/\D/g, ''); if (d.length >= 10 && d.length <= 11) d = '55' + d; return d.length >= 12 ? 'https://wa.me/' + d : ''; }
  async function alApi(method, body) {
    var r = await fetch('/api/implantacao?acao=alarmes', { method: method, headers: { Authorization: 'Bearer ' + token(), 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' });
    if (!r.ok) throw new Error('alarme'); var j = await r.json(); try { window.dispatchEvent(new CustomEvent('wm-alarmes', { detail: j.alarmes || [] })); } catch (e) {} return j;
  }
  function mostraAlarme(a) {
    if (alAtivos[a.id]) return; alAtivos[a.id] = true;
    var d = document.createElement('div'); d.className = 'tr al'; d.dataset.al = a.id;
    var wa = waLink(a.telefone);
    d.innerHTML = '<b>⏰ Hora de chamar o cliente</b><div class="dt">' + esc([a.email, a.telefone, a.aba].filter(Boolean).join(' · ')) + '</div>' + (a.nota ? '<div class="dt" style="margin-top:4px">📝 ' + esc(a.nota) + '</div>' : '') +
      '<div class="ac">' + (wa ? '<a href="' + wa + '" target="_blank" rel="noopener">WhatsApp</a>' : '') + '<button type="button" data-x="adiar">Adiar 15 min</button><button type="button" data-x="feito">Feito ✓</button></div>';
    d.addEventListener('click', async function (e) {
      var b = e.target.closest('[data-x]'); if (!b) return;
      try { if (b.dataset.x === 'adiar') await alApi('PATCH', { id: a.id, quando: Date.now() + 15 * 60e3 }); else await alApi('DELETE', { id: a.id }); } catch (x) {}
      delete alAtivos[a.id]; d.remove();
    });
    caixa().prepend(d);
  }
  async function buscaAlarmes() {
    if (parado || !token()) return;
    try {
      var j = await alApi('GET'); var agora = j.agora || Date.now(), vencidos = 0;
      (j.alarmes || []).forEach(function (a) { if (a.quando <= agora) { vencidos++; mostraAlarme(a); } });
      // some de outras abas: tira cartões de alarmes que já não estão vencidos (feito ou adiado em outra aba)
      document.querySelectorAll('#wm-tr .tr.al').forEach(function (d) { var a = (j.alarmes || []).filter(function (x) { return x.id === d.dataset.al; })[0]; if (!a || a.quando > agora) { delete alAtivos[d.dataset.al]; d.remove(); } });
      // fica alertando: toca de novo a cada 2 minutos enquanto tiver cliente para chamar
      if (vencidos && souLider() && Date.now() - alUltimoBip > 110000) {
        alUltimoBip = Date.now(); bip();
        try { if ('Notification' in window && Notification.permission === 'granted') new Notification('⏰ Chamar ' + vencidos + ' cliente(s)', { body: 'Abra o guia para ver quem chamar.', tag: 'wm-alarme' }); } catch (x) {}
      }
    } catch (e) {}
  }

  function inicia() { mostraEu(); buscaAlarmes(); setInterval(function () { if (!document.hidden || souLider()) buscaAlarmes(); }, 60000); busca(); setInterval(function () { if (!document.hidden || souLider()) busca(); }, INTERVALO); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
})();
