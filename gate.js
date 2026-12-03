/* PORTÃO DE LOGIN do Suporte WhatsMenu
   Colocado no <head> das páginas internas do guia. Antes de mostrar qualquer coisa, confere se a pessoa
   está logada (mesma conta do guia). Sem login, aparece a tela de Entrar / Criar conta.
   Conta nova só entra depois que um administrador aprovar (página Usuários).
   Páginas dos clientes (agendar, chamada) NÃO usam este arquivo. */
(function () {
  if (window.__wmGate) return; window.__wmGate = true;
  var html = document.documentElement;
  // link de "criar senha nova" do e-mail: deixa a própria página tratar
  if (/^#redefinir=/.test(location.hash)) return;

  html.classList.add('g-trava');
  var css = document.createElement('style');
  css.textContent =
    'html.g-trava body>*:not(#g-gate){visibility:hidden!important}' +
    'html.g-trava body{overflow:hidden!important}' +
    '#g-gate{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:20px 16px;overflow:auto;' +
      'background:radial-gradient(900px 600px at 10% -10%,rgba(205,255,120,.55),transparent 60%),radial-gradient(900px 700px at 100% 0%,rgba(0,205,185,.45),transparent 60%),linear-gradient(158deg,#22cc62,#00a63e 45%,#00702f);' +
      'font:15px/1.5 "Figtree","Segoe UI",system-ui,sans-serif;color:#14251b}' +
    '#g-gate .g-box{width:100%;max-width:420px;background:rgba(255,255,255,.96);border-radius:22px;padding:26px 24px;box-shadow:0 24px 60px rgba(0,40,15,.35)}' +
    '#g-gate .g-logo{display:flex;align-items:center;gap:12px;margin-bottom:14px}' +
    '#g-gate .g-logo img{width:52px;height:52px;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.12)}' +
    '#g-gate h1{margin:0;font:800 1.45rem/1.1 "Bricolage Grotesque","Segoe UI",system-ui,sans-serif;color:#0f3b22}' +
    '#g-gate .g-sub{margin:2px 0 0;color:#4f6357;font-size:.88rem}' +
    '#g-gate .g-tabs{display:flex;background:#e6f6ec;border-radius:10px;padding:4px;gap:4px;margin:16px 0}' +
    '#g-gate .g-tabs button{flex:1;font-weight:700;font-size:.9rem;font-family:inherit;border:0;background:transparent;color:#007a2e;border-radius:8px;padding:9px;cursor:pointer}' +
    '#g-gate .g-tabs button.on{background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.12)}' +
    '#g-gate form{display:flex;flex-direction:column;gap:11px}' +
    '#g-gate label{display:flex;flex-direction:column;gap:4px;font-weight:700;font-size:.84rem;color:#007a2e}' +
    '#g-gate .g-hint{font-weight:400;color:#4f6357;font-size:.78rem}' +
    '#g-gate input{font-size:15px;font-family:inherit;color:#14251b;background:#fff;border:1.5px solid #d7e6dc;border-radius:10px;padding:10px 12px;width:100%;box-sizing:border-box}' +
    '#g-gate input:focus{outline:none;border-color:#00a63e;box-shadow:0 0 0 3px rgba(0,166,62,.15)}' +
    '#g-gate button[type=submit]{font-weight:700;font-size:.95rem;font-family:inherit;background:#00a63e;color:#fff;border:0;border-radius:10px;padding:12px;cursor:pointer;box-shadow:0 3px 0 #007a2e;margin-top:2px}' +
    '#g-gate button[type=submit]:hover{background:#007a2e}#g-gate button[type=submit]:disabled{opacity:.6;cursor:wait}' +
    '#g-gate .g-link{background:none;border:0;color:#007a2e;font-weight:700;font-size:.85rem;font-family:inherit;text-decoration:underline;cursor:pointer;align-self:center;padding:2px}' +
    '#g-gate button:focus-visible,#g-gate .g-link:focus-visible{outline:3px solid #ffd23f;outline-offset:2px}' +
    '#g-gate .g-msg{min-height:1.2em;margin:12px 0 0;font-weight:600;font-size:.9rem;color:#b3261e}' +
    '#g-gate .g-msg.ok{color:#007a2e;background:#e6f6ec;border-radius:10px;padding:10px 12px}' +
    '#g-gate .g-msg:empty{padding:0;background:none}' +
    '#g-gate .g-load{text-align:center;color:#fff;font-weight:700;font-size:1rem}' +
    '#g-pend{position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147482000;background:#fff3e0;color:#6b3a00;border:2px solid #f3c48b;border-radius:999px;padding:8px 16px;font:700 .88rem "Figtree","Segoe UI",system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.18);text-decoration:none;white-space:nowrap;max-width:calc(100vw - 24px);overflow:hidden;text-overflow:ellipsis}' +
    '#g-pend:hover{background:#ffe7c2}';
  (document.head || html).appendChild(css);

  var token = '';
  try { token = localStorage.getItem('impl-token') || ''; } catch (e) {}

  function quandoPronto(fn) { if (document.body) fn(); else document.addEventListener('DOMContentLoaded', fn); }
  function libera() { html.classList.remove('g-trava'); var g = document.getElementById('g-gate'); if (g) g.remove(); }

  async function chama(acao, metodo, corpo, tk) {
    var h = { 'Content-Type': 'application/json' };
    if (tk) h.Authorization = 'Bearer ' + tk;
    var r = await fetch('/api/implantacao?acao=' + acao, { method: metodo, headers: h, body: corpo ? JSON.stringify(corpo) : undefined, cache: 'no-store' });
    var j = await r.json().catch(function () { return {}; });
    if (!r.ok) { var e = new Error(j.erro || 'Não foi possível agora. Tente de novo.'); e.status = r.status; throw e; }
    return j;
  }

  function avisoPendentes(n) {
    if (!n || !/(^\/$|index\.html$|\/$)/.test(location.pathname)) return;
    quandoPronto(function () {
      var a = document.createElement('a'); a.id = 'g-pend'; a.href = 'usuarios.html';
      a.textContent = '⏳ ' + n + (n === 1 ? ' conta aguardando a sua aprovação · Aprovar' : ' contas aguardando a sua aprovação · Aprovar');
      document.body.appendChild(a);
    });
  }

  function telaLogin(aviso) {
    quandoPronto(function () {
      if (document.getElementById('g-gate')) return;
      var g = document.createElement('div'); g.id = 'g-gate'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-modal', 'true'); g.setAttribute('aria-labelledby', 'g-tit');
      g.innerHTML =
        '<div class="g-box">' +
        '<div class="g-logo"><img src="logo.png" alt=""><div><h1 id="g-tit">Suporte WhatsMenu</h1><p class="g-sub">Entre com a sua conta da equipe para acessar o guia.</p></div></div>' +
        '<div class="g-tabs" role="tablist"><button type="button" class="on" data-g="entrar">Entrar</button><button type="button" data-g="criar">Criar conta</button></div>' +
        '<form id="g-entrar" autocomplete="on">' +
          '<label>Usuário<input id="g-user" autocomplete="username" autocapitalize="off" required maxlength="30"></label>' +
          '<label>Senha<input id="g-pass" type="password" autocomplete="current-password" required></label>' +
          '<button type="submit" id="g-entrar-btn">Entrar</button>' +
          '<button type="button" class="g-link" id="g-esq-link">Esqueci minha senha</button>' +
        '</form>' +
        '<form id="g-criar" hidden autocomplete="on">' +
          '<label>Seu nome<input id="g-c-nome" required maxlength="60"></label>' +
          '<label>Usuário<span class="g-hint">Sem espaço e sem acento. Ex.: kevin, ana.souza</span><input id="g-c-user" autocomplete="username" autocapitalize="off" required maxlength="30"></label>' +
          '<label>E-mail<span class="g-hint">Usado para recuperar a senha.</span><input id="g-c-email" type="email" autocomplete="email" required maxlength="120"></label>' +
          '<label>Senha<span class="g-hint">Pelo menos 6 caracteres.</span><input id="g-c-pass" type="password" autocomplete="new-password" required></label>' +
          '<label>Repita a senha<input id="g-c-pass2" type="password" autocomplete="new-password" required></label>' +
          '<label id="g-c-eq-l" hidden>Senha da equipe<input id="g-c-eq" type="password" autocomplete="off"></label>' +
          '<button type="submit" id="g-criar-btn">Criar conta</button>' +
          '<p class="g-hint" style="margin:0;text-align:center">Depois de criar, o administrador precisa aprovar o seu acesso.</p>' +
        '</form>' +
        '<form id="g-esq" hidden>' +
          '<p class="g-hint" style="margin:0">Digite o e-mail da sua conta. Vamos mandar um link para você criar uma senha nova.</p>' +
          '<label>E-mail<input id="g-q-email" type="email" autocomplete="email" required maxlength="120"></label>' +
          '<button type="submit" id="g-esq-btn">Enviar link</button>' +
          '<button type="button" class="g-link" id="g-voltar">← Voltar para entrar</button>' +
        '</form>' +
        '<p class="g-msg" id="g-msg" role="status"></p>' +
        '</div>';
      document.body.appendChild(g);
      var $ = function (id) { return document.getElementById(id); };
      function msg(t, ok) { var m = $('g-msg'); m.textContent = t || ''; m.className = 'g-msg' + (ok ? ' ok' : ''); }
      function mostra(id) { ['g-entrar', 'g-criar', 'g-esq'].forEach(function (f) { $(f).hidden = f !== id; }); msg(''); }
      g.querySelector('.g-tabs').addEventListener('click', function (e) {
        var b = e.target.closest('[data-g]'); if (!b) return;
        g.querySelectorAll('.g-tabs button').forEach(function (x) { x.classList.toggle('on', x === b); });
        mostra(b.dataset.g === 'criar' ? 'g-criar' : 'g-entrar');
      });
      $('g-esq-link').onclick = function () { mostra('g-esq'); $('g-q-email').focus(); };
      $('g-voltar').onclick = function () { mostra('g-entrar'); };
      if (aviso) msg(aviso);
      setTimeout(function () { $('g-user').focus(); }, 30);

      $('g-entrar').addEventListener('submit', async function (e) {
        e.preventDefault(); $('g-entrar-btn').disabled = true; msg('');
        try {
          var r = await chama('entrar', 'POST', { usuario: $('g-user').value, senha: $('g-pass').value });
          try { localStorage.setItem('impl-token', r.token); } catch (x) {}
          location.reload();
        } catch (err) { msg(err.message); $('g-entrar-btn').disabled = false; }
      });
      $('g-criar').addEventListener('submit', async function (e) {
        e.preventDefault();
        if ($('g-c-pass').value !== $('g-c-pass2').value) { msg('As senhas não são iguais.'); return; }
        $('g-criar-btn').disabled = true;
        try {
          var r = await chama('cadastro', 'POST', { nome: $('g-c-nome').value, usuario: $('g-c-user').value, email: $('g-c-email').value, senha: $('g-c-pass').value, senhaEquipe: $('g-c-eq').value });
          if (r.token) { try { localStorage.setItem('impl-token', r.token); } catch (x) {} location.reload(); return; }
          $('g-criar').reset(); mostra('g-entrar');
          g.querySelectorAll('.g-tabs button').forEach(function (x) { x.classList.toggle('on', x.dataset.g === 'entrar'); });
          msg(r.msg || 'Conta criada! Agora é só aguardar o administrador aprovar o seu acesso.', true);
        } catch (err) { msg(err.message); }
        finally { $('g-criar-btn').disabled = false; }
      });
      $('g-esq').addEventListener('submit', async function (e) {
        e.preventDefault(); $('g-esq-btn').disabled = true;
        try { var r = await chama('esqueci', 'POST', { email: $('g-q-email').value }); msg(r.msg || 'Se o e-mail estiver cadastrado, você vai receber o link.', true); }
        catch (err) { msg(err.message); } finally { $('g-esq-btn').disabled = false; }
      });
      chama('config', 'GET').then(function (c) { if (c && c.pedeSenhaEquipe) { $('g-c-eq-l').hidden = false; $('g-c-eq').required = true; } }).catch(function () {});
    });
  }

  if (!token) { telaLogin(); return; }
  chama('eu', 'GET', null, token).then(function (u) {
    libera();
    avisoPendentes(u && u.admin ? u.pendentes : 0);
  }).catch(function (err) {
    if (err.status === 401 || err.status === 403) { try { localStorage.removeItem('impl-token'); } catch (x) {} telaLogin(); }
    else telaLogin('Não consegui conferir o seu login agora (sem conexão?). Tente entrar de novo.');
  });
})();
