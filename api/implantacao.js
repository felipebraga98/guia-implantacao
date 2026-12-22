// API da aba "Clientes Implantação".
// Cada pessoa entra com usuário e senha; tudo que ela cria ou altera fica registrado com o nome dela.
// Usa o mesmo banco Upstash Redis das outras listas (KV_REST_API_URL / KV_REST_API_TOKEN).
// Se a variável SENHA_EQUIPE existir, ela é pedida para CRIAR conta (evita estranho criando login).
// ADMINS_IMPLANTACAO: usuários que podem excluir clientes, separados por vírgula (ex.: felipebraga,kevin).
// Recuperação de senha por e-mail (Gmail): EMAIL_USUARIO (o endereço Gmail que envia) e EMAIL_SENHA_APP (senha de app do Google).
// SITE_URL (opcional): endereço do site usado no link do e-mail. Sem ela, usa o endereço que a pessoa está acessando.

const crypto = require('crypto');
const EQUIPE = require('./_equipe.js');
const DADOS_INICIAIS = require('./_implantacao-dados.js');

const K = {
  usuarios: 'impl:usuarios',
  clientes: 'impl:clientes',
  // trocar a versão (v2 → v3…) recomeça a lista do zero a partir da planilha
  seed: 'impl:seed:v3',
  log: 'impl:log',
  sessao: (t) => 'impl:sessao:' + t,
  tentativas: (u) => 'impl:tent:' + u,
  emails: 'impl:emails',                 // e-mail -> usuário
  reset: (t) => 'impl:reset:' + t,       // link de redefinição (vale 1 hora)
  limite: (k) => 'impl:lim:' + k,
  statusOpcoes: 'impl:status-opcoes',
  acessos: 'impl:acessos',              // logins de ferramentas da equipe (só para quem está logado)   // questões criadas pela equipe (JSON)
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SESSAO_DIAS = 30;
const ABAS = ['Implantação'];
const CAMPOS = ['aba', 'dataEntrada', 'email', 'telefone', 'status', 'falta'];
const NOMES_CAMPOS = { aba: 'Aba', dataEntrada: 'Data entrada', email: 'E-mail', telefone: 'Telefone', status: 'Status', falta: 'O que falta' };

function cfg() {
  return {
    url: process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN,
  };
}

async function redis(cmd) { return require('./_equipe').redis(cmd); }

const limpa = (v, max) => String(v == null ? '' : v).trim().slice(0, max);
const agora = () => new Date().toISOString();
const novoId = () => Date.now().toString(36) + crypto.randomBytes(4).toString('hex');

function hashSenha(senha, salt) {
  return crypto.scryptSync(senha, salt, 64).toString('hex');
}

function senhaConfere(senha, user) {
  const a = Buffer.from(hashSenha(senha, user.salt), 'hex');
  const b = Buffer.from(user.hash, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

async function criarSessao(usuario) {
  const token = crypto.randomBytes(24).toString('hex');
  await redis(['SET', K.sessao(token), usuario, 'EX', String(SESSAO_DIAS * 86400)]);
  return token;
}

async function usuarioLogado(req) {
  return EQUIPE.equipeLogada(req, { marcarAcesso: true });
}

/** Conta quantas vezes uma ação aconteceu na janela (segundos) e diz se passou do limite. */
async function passouLimite(chave, max, janela) {
  const n = await redis(['INCR', K.limite(chave)]);
  if (n === 1) await redis(['EXPIRE', K.limite(chave), String(janela)]);
  return n > max;
}

async function enviarEmailRedefinicao(para, nome, link) {
  const nodemailer = require('nodemailer');
  const t = nodemailer.createTransport({ service: 'gmail', auth: { user: process.env.EMAIL_USUARIO, pass: process.env.EMAIL_SENHA_APP } });
  const primeiro = String(nome || '').split(' ')[0] || 'tudo bem';
  await t.sendMail({
    from: '"Suporte WhatsMenu" <' + process.env.EMAIL_USUARIO + '>',
    to: para,
    subject: 'Redefinir sua senha — Suporte WhatsMenu',
    text: 'Oi, ' + primeiro + '!\n\nRecebemos um pedido para redefinir a sua senha do guia do Suporte WhatsMenu.\nAbra este link para criar uma senha nova (vale por 1 hora):\n' + link + '\n\nSe não foi você, é só ignorar este e-mail.',
    html: '<div style="font-family:Arial,sans-serif;font-size:15px;color:#14251b;max-width:520px">' +
      '<p>Oi, ' + primeiro.replace(/[<>&]/g, '') + '!</p>' +
      '<p>Recebemos um pedido para redefinir a sua senha do guia do <b>Suporte WhatsMenu</b>.</p>' +
      '<p><a href="' + link + '" style="display:inline-block;background:#00a63e;color:#fff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:10px">Criar senha nova</a></p>' +
      '<p style="color:#4f6357;font-size:13px">O link vale por 1 hora e só pode ser usado uma vez. Se não foi você, é só ignorar este e-mail.</p></div>',
  });
}

/** Uma única vez por versão: troca a lista pelos clientes da planilha (as contas de login continuam).
 *  Quem já estava na lista (mesmo e-mail) mantém "o que falta" e o histórico; a lista antiga fica guardada numa cópia de segurança. */
async function importarPlanilha() {
  const primeiraVez = await redis(['SET', K.seed, agora(), 'NX']);
  if (primeiraVez !== 'OK') return;
  const antigos = (await redis(['HGETALL', K.clientes])) || [];
  if (antigos.length) await redis(['HSET', 'impl:clientes:copia-v2', ...antigos]);
  const porEmail = {};
  for (let i = 0; i < antigos.length; i += 2) {
    try { const x = JSON.parse(antigos[i + 1]); const k = String(x.email || '').trim().toLowerCase(); if (k && !porEmail[k]) porEmail[k] = x; } catch (e) {}
  }
  await redis(['DEL', K.clientes]);
  const cmd = ['HSET', K.clientes];
  const quando = agora(), origem = 'Planilha · Relatório 23/11';
  DADOS_INICIAIS.forEach((d, i) => {
    const velho = porEmail[String(d.email || '').trim().toLowerCase()];
    let item;
    if (velho) {
      item = Object.assign({}, velho, { aba: ABAS[0], dataEntrada: d.dataEntrada || velho.dataEntrada, telefone: d.telefone || velho.telefone, status: d.status || velho.status });
      const mud = [];
      if ((velho.status || '') !== (item.status || '')) mud.push({ campo: 'Status', de: velho.status || '', para: item.status });
      if ((velho.telefone || '') !== (item.telefone || '')) mud.push({ campo: 'Telefone', de: velho.telefone || '', para: item.telefone });
      if (mud.length) item.hist = [...mud.map((m) => ({ ...m, quem: origem, quando })), ...(velho.hist || [])].slice(0, 50);
    } else {
      item = { id: 'r' + String(i + 1).padStart(3, '0'), aba: ABAS[0], dataEntrada: d.dataEntrada, email: d.email, telefone: d.telefone, status: d.status, falta: d.falta || '',
        criadoPor: origem, criadoEm: quando, atualizadoPor: origem, atualizadoEm: quando, hist: [] };
    }
    cmd.push(item.id, JSON.stringify(item));
  });
  if (cmd.length > 2) await redis(cmd);
}

const ehAdmin = (usuario) => EQUIPE.ehAdmin(usuario);

async function registrarLog(texto) {
  await redis(['LPUSH', K.log, JSON.stringify({ quando: agora(), texto })]);
  await redis(['LTRIM', K.log, '0', '999']);
}

/** Clientes antigos não tinham o campo "aba": descobre pela origem da importação. */
function comAba(item) {
  if (!ABAS.includes(item.aba)) item.aba = ABAS[0];
  return item;
}

function corpo(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body || '{}'); } catch (e) { return {}; }
}


// ===== importação de clientes (lista colada ou relatório do WhatsMenu): ignora quem já está na lista =====
const chaveFone = (t) => { let d = String(t || '').replace(/\D/g, ''); if (d.length >= 12 && d.startsWith('55')) d = d.slice(2); return d.length >= 10 ? d.slice(0, 2) + d.slice(-8) : ''; };
async function importarItens(itens, origem) {
  await importarPlanilha();
  const emails = new Set(), fones = new Set();
  const arr = (await redis(['HGETALL', K.clientes])) || [];
  for (let i = 0; i < arr.length; i += 2) {
    try { const x = JSON.parse(arr[i + 1]); const e = String(x.email || '').trim().toLowerCase(); if (e) emails.add(e); const f = chaveFone(x.telefone); if (f) fones.add(f); } catch (e) {}
  }
  const quando = agora();
  const cmd = ['HSET', K.clientes]; let novos = 0, ignorados = 0, invalidos = 0; const quem = [];
  for (const b of itens) {
    const email = limpa(b && b.email, 200), telefone = limpa(b && b.telefone, 40).replace(/\D/g, '');
    const dataEntrada = /^\d{4}-\d{2}-\d{2}$/.test(limpa(b && b.dataEntrada, 10)) ? limpa(b.dataEntrada, 10) : '';
    if (!email && !telefone) { invalidos++; continue; }
    const e = email.toLowerCase(), f = chaveFone(telefone);
    if ((e && emails.has(e)) || (f && fones.has(f))) { ignorados++; continue; }
    const item = { id: novoId(), aba: ABAS[0], dataEntrada, email, telefone, status: limpa(b && b.status, 60), falta: '',
      criadoPor: origem, criadoEm: quando, atualizadoPor: origem, atualizadoEm: quando, hist: [] };
    if (e) emails.add(e); if (f) fones.add(f);
    cmd.push(item.id, JSON.stringify(item)); novos++; quem.push(email || telefone);
  }
  if (novos) await redis(cmd);
  return { novos, ignorados, invalidos, quem: quem.slice(0, 50) };
}

/** Entra no painel ADM do WhatsMenu com a conta da integração (WM_RELATORIO_EMAIL / WM_RELATORIO_SENHA, só na Vercel)
 *  e baixa o "Relatório de ativação" (Relatórios implementados) dos últimos dias. Só leitura. */
const WM_SITE = 'https://new.whatsmenu.com.br', WM_API = 'https://two.whatsmenu.com.br';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const CAB_SITE = { Origin: 'https://new.whatsmenu.com.br', Referer: 'https://new.whatsmenu.com.br/adm/report/implemented-reports', Accept: 'application/json, text/plain, */*', 'Accept-Language': 'pt-BR,pt;q=0.9' };
async function tokenWhatsMenu() {
  const u = await loginWhatsMenu();
  const tk = u && u.v3Token;
  if (!tk) throw new Error('Não consegui entrar no WhatsMenu com a conta da integração. Confira o e-mail e a senha na Vercel.');
  return tk;
}
/** Faz o login no ADM e devolve o "user" da sessão (tem os tokens). Usado também pelo follow-up automático. */
async function loginWhatsMenu() {
  const usuario = process.env.WM_RELATORIO_EMAIL, senha = process.env.WM_RELATORIO_SENHA;
  if (!usuario || !senha) throw new Error('Falta cadastrar WM_RELATORIO_EMAIL e WM_RELATORIO_SENHA nas variáveis da Vercel.');
  const jar = {};
  const guarda = (r) => {
    const lista = typeof r.headers.getSetCookie === 'function' ? r.headers.getSetCookie() : (r.headers.get('set-cookie') ? [r.headers.get('set-cookie')] : []);
    for (const c of lista) { const kv = String(c).split(';')[0]; const i = kv.indexOf('='); if (i > 0) jar[kv.slice(0, i).trim()] = kv.slice(i + 1); }
  };
  const cookie = () => Object.entries(jar).map(([k, v]) => k + '=' + v).join('; ');
  let r = await fetch(WM_SITE + '/api/auth/csrf', { headers: { 'User-Agent': UA } }); guarda(r);
  const { csrfToken } = await r.json().catch(() => ({}));
  if (!csrfToken) throw new Error('O WhatsMenu não respondeu ao login (csrf).');
  r = await fetch(WM_SITE + '/api/auth/callback/credentials', {
    method: 'POST', redirect: 'manual',
    headers: Object.assign({ 'Content-Type': 'application/x-www-form-urlencoded', Cookie: cookie(), 'User-Agent': UA }, CAB_SITE),
    body: new URLSearchParams({ username: usuario, password: senha, ip: '', userAgent: UA, csrfToken, callbackUrl: WM_SITE + '/dashboard/request', json: 'true' }).toString(),
  });
  guarda(r);
  r = await fetch(WM_SITE + '/api/auth/session', { headers: { Cookie: cookie(), 'User-Agent': UA } });
  const s = await r.json().catch(() => ({}));
  if (!s || !s.user) throw new Error('Não consegui entrar no WhatsMenu com a conta da integração. Confira o e-mail e a senha na Vercel.');
  return s.user;
}
const STATUS_WM = { at_risk: 'Em risco', growing: 'Em crescimento', growth: 'Em crescimento', in_growth: 'Em crescimento' };
async function relatorioWhatsMenu(dias) {
  const tk = await tokenWhatsMenu();
  const fim = new Date(Date.now() - 3 * 3600e3), ini = new Date(fim.getTime() - (dias || 30) * 86400e3);
  const ymd = (d) => d.toISOString().slice(0, 10);
  const filters = { startDate: ymd(ini), finalDate: ymd(fim) };
  const itens = [];
  for (let page = 1; page <= 40; page++) {
    const r = await fetch(WM_API + '/dashboard/reports/implemented-reports/' + page, {
      method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk, 'User-Agent': UA }, CAB_SITE), body: JSON.stringify({ filters, page }),
    });
    if (!r.ok) {
      const txt = (await r.text().catch(() => '')).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160);
      throw new Error('O relatório do WhatsMenu respondeu ' + r.status + (txt ? ' (' + txt + ')' : '') + '.');
    }
    const j = await r.json(); const u = (j && j.users) || {};
    for (const x of u.data || []) {
      const h = x.health || {};
      const media = Number(h.averageOrdersPerOpenDay);
      const status = STATUS_WM[h.status] || (Number.isFinite(media) ? (media >= 10 ? 'Em crescimento' : 'Em risco') : '');
      itens.push({ dataEntrada: String(h.entryDate || x.created_at || '').slice(0, 10), email: x.email || '', telefone: x.whatsapp || '', status });
    }
    const m = u.meta || {}; if (!m.lastPage || page >= m.lastPage) break;
  }
  return { itens, periodo: filters };
}
async function sincronizarRelatorio(quem) {
  const reg = { quando: agora(), por: quem };
  try {
    const { itens, periodo } = await relatorioWhatsMenu(30);
    const r = await importarItens(itens, 'Relatório WhatsMenu (automático)');
    Object.assign(reg, { lidos: itens.length, periodo }, r);
    await registrarLog(`Busca no relatório do WhatsMenu (${quem}): ${r.novos} novo(s), ${r.ignorados} já estavam na lista`);
  } catch (e) { reg.erro = e.message; }
  await redis(['SET', 'impl:sync:ultimo', JSON.stringify(reg)]);
  return reg;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const { url, token } = cfg();
  if (!url || !token) return res.status(500).json({ erro: 'Banco de dados não conectado no Vercel.' });

  const acao = String((req.query && req.query.acao) || 'clientes');
  const body = req.method === 'GET' ? {} : corpo(req);

  try {
    // ---------- Vercel Cron: todo dia 9h (Brasília) busca os clientes novos no relatório do WhatsMenu ----------
    if (acao === 'sync-relatorio' && req.method === 'GET') {
      const segredo = process.env.CRON_SECRET;
      if (!segredo || req.headers.authorization !== 'Bearer ' + segredo) return res.status(401).json({ erro: 'Não autorizado.' });
      const r = await sincronizarRelatorio('Agendamento diário');
      return res.status(r.erro ? 502 : 200).json(r);
    }
    // ---------- contas ----------
    if (acao === 'config') {
      return res.status(200).json({ pedeSenhaEquipe: !!process.env.SENHA_EQUIPE });
    }

    if (acao === 'cadastro' && req.method === 'POST') {
      const equipe = process.env.SENHA_EQUIPE;
      if (equipe && body.senhaEquipe !== equipe) {
        return res.status(401).json({ erro: 'Senha da equipe incorreta.' });
      }
      const nome = limpa(body.nome, 60);
      const usuario = limpa(body.usuario, 30).toLowerCase();
      const senha = String(body.senha || '');
      if (nome.length < 2) return res.status(400).json({ erro: 'Informe seu nome.' });
      if (!/^[a-z0-9._-]{3,30}$/.test(usuario)) {
        return res.status(400).json({ erro: 'Usuário deve ter de 3 a 30 letras ou números, sem espaço e sem acento.' });
      }
      if (senha.length < 6) return res.status(400).json({ erro: 'A senha precisa ter pelo menos 6 caracteres.' });
      const email = limpa(body.email, 120).toLowerCase();
      if (!EMAIL_RE.test(email)) return res.status(400).json({ erro: 'Informe um e-mail válido. Ele serve para recuperar a senha.' });
      const dono = await redis(['HGET', K.emails, email]);
      if (dono) return res.status(409).json({ erro: 'Esse e-mail já está em uma conta. Use "Esqueci minha senha".' });

      const salt = crypto.randomBytes(16).toString('hex');
      // conta nova só entra depois que um administrador aprovar (admins fixos do Vercel entram direto)
      const adminFixo = EQUIPE.adminsFixos().includes(usuario);
      const user = { usuario, nome, email, salt, hash: hashSenha(senha, salt), criadoEm: agora() };
      if (!adminFixo) user.pendente = true;
      const criado = await redis(['HSETNX', K.usuarios, usuario, JSON.stringify(user)]);
      if (!criado) return res.status(409).json({ erro: 'Esse usuário já existe. Escolha outro ou entre com ele.' });
      await redis(['HSET', K.emails, email, usuario]);

      if (!adminFixo) {
        await registrarLog(`${nome} (${usuario}) criou a conta e aguarda aprovação`);
        return res.status(202).json({ pendente: true, usuario, nome, msg: 'Conta criada! Agora é só aguardar um administrador aprovar o seu acesso. Depois disso, entre com o seu usuário e senha.' });
      }
      await registrarLog(`${nome} (${usuario}) criou a conta`);
      return res.status(201).json({ token: await criarSessao(usuario), usuario, nome, email, admin: true });
    }

    if (acao === 'entrar' && req.method === 'POST') {
      const usuario = limpa(body.usuario, 30).toLowerCase();
      const tent = Number(await redis(['GET', K.tentativas(usuario)])) || 0;
      if (tent >= 10) return res.status(429).json({ erro: 'Muitas tentativas. Espere 15 minutos.' });

      const raw = usuario && (await redis(['HGET', K.usuarios, usuario]));
      const user = raw ? JSON.parse(raw) : null;
      if (!user || !senhaConfere(String(body.senha || ''), user)) {
        await redis(['INCR', K.tentativas(usuario)]);
        await redis(['EXPIRE', K.tentativas(usuario), '900']);
        return res.status(401).json({ erro: 'Usuário ou senha incorretos.' });
      }
      await redis(['DEL', K.tentativas(usuario)]);
      if (user.bloqueado) return res.status(403).json({ erro: 'Sua conta está bloqueada. Fale com um administrador.' });
      if (user.pendente) return res.status(403).json({ erro: 'Sua conta ainda está aguardando a aprovação do administrador. Assim que for aprovada, você consegue entrar.', pendente: true });
      user.ultimoAcesso = agora();
      await redis(['HSET', K.usuarios, usuario, JSON.stringify(user)]);
      return res.status(200).json({ token: await criarSessao(usuario), usuario, nome: user.nome, email: user.email || '', admin: await ehAdmin(usuario), trocarSenha: !!user.trocarSenha });
    }

    // ---------- esqueci minha senha ----------
    if (acao === 'esqueci' && req.method === 'POST') {
      if (!process.env.EMAIL_USUARIO || !process.env.EMAIL_SENHA_APP) {
        return res.status(503).json({ erro: 'A recuperação por e-mail ainda não foi configurada. Fale com um administrador.' });
      }
      const email = limpa(body.email, 120).toLowerCase();
      if (!EMAIL_RE.test(email)) return res.status(400).json({ erro: 'Informe o e-mail da sua conta.' });
      const ip = String(req.headers['x-forwarded-for'] || 'anon').split(',')[0].trim();
      if (await passouLimite('ip:' + ip, 8, 3600) || await passouLimite('em:' + email, 3, 3600)) {
        return res.status(429).json({ erro: 'Muitos pedidos. Espere um pouco e tente de novo.' });
      }
      const resposta = { ok: true, msg: 'Se esse e-mail estiver cadastrado, enviamos um link para criar uma senha nova. Confira a caixa de entrada e o spam.' };
      const usuario = await redis(['HGET', K.emails, email]);
      if (!usuario) return res.status(200).json(resposta);
      const raw = await redis(['HGET', K.usuarios, usuario]);
      if (!raw) return res.status(200).json(resposta);
      const user = JSON.parse(raw);
      const tk = crypto.randomBytes(24).toString('hex');
      await redis(['SET', K.reset(tk), usuario, 'EX', '3600']);
      const base = (process.env.SITE_URL || ('https://' + (req.headers['x-forwarded-host'] || req.headers.host))).replace(/\/+$/, '');
      try {
        await enviarEmailRedefinicao(email, user.nome, base + '/clientes-implantacao.html#redefinir=' + tk);
      } catch (e) {
        await redis(['DEL', K.reset(tk)]);
        return res.status(502).json({ erro: 'Não consegui enviar o e-mail agora. Avise um administrador.' });
      }
      await registrarLog(`Pedido de nova senha enviado para ${user.nome} (${usuario})`);
      return res.status(200).json(resposta);
    }

    if (acao === 'redefinir' && req.method === 'POST') {
      const tk = limpa(body.token, 60);
      const senha = String(body.senha || '');
      if (!/^[a-f0-9]{48}$/.test(tk)) return res.status(400).json({ erro: 'Link inválido. Peça um novo em "Esqueci minha senha".' });
      if (senha.length < 6) return res.status(400).json({ erro: 'A senha precisa ter pelo menos 6 caracteres.' });
      const usuario = await redis(['GET', K.reset(tk)]);
      if (!usuario) return res.status(400).json({ erro: 'Esse link já foi usado ou expirou. Peça um novo em "Esqueci minha senha".' });
      const raw = await redis(['HGET', K.usuarios, usuario]);
      if (!raw) return res.status(400).json({ erro: 'Conta não encontrada.' });
      const user = JSON.parse(raw);
      user.salt = crypto.randomBytes(16).toString('hex');
      user.hash = hashSenha(senha, user.salt);
      user.senhaTrocadaEm = agora();
      delete user.trocarSenha;
      await redis(['HSET', K.usuarios, usuario, JSON.stringify(user)]);
      await redis(['DEL', K.reset(tk)]);
      await redis(['DEL', K.tentativas(usuario)]);
      await registrarLog(`${user.nome} (${usuario}) criou uma senha nova pelo e-mail`);
      if (user.pendente) return res.status(200).json({ pendente: true, msg: 'Senha salva! Sua conta ainda está aguardando a aprovação do administrador.' });
      return res.status(200).json({ token: await criarSessao(usuario), usuario, nome: user.nome, email: user.email || '', admin: await ehAdmin(usuario) });
    }

    // daqui pra baixo precisa estar logado
    const eu = await usuarioLogado(req);
    if (!eu) return res.status(401).json({ erro: 'Entre com seu usuário e senha.', precisaLogin: true });

    if (acao === 'eu') {
      let pendentes = 0;
      if (eu.admin) {
        const arr = (await redis(['HGETALL', K.usuarios])) || [];
        for (let i = 1; i < arr.length; i += 2) { try { if (JSON.parse(arr[i]).pendente) pendentes++; } catch (e) {} }
      }
      return res.status(200).json({ usuario: eu.usuario, nome: eu.nome, email: eu.email, admin: eu.admin, trocarSenha: eu.trocarSenha, pendentes });
    }

    // ---------- trocar a própria senha (obrigatório depois que um admin gera senha nova) ----------
    if (acao === 'trocarsenha' && req.method === 'POST') {
      const raw = await redis(['HGET', K.usuarios, eu.usuario]);
      const user = JSON.parse(raw);
      if (!senhaConfere(String(body.atual || ''), user)) return res.status(400).json({ erro: 'A senha atual não confere.' });
      const nova = String(body.nova || '');
      if (nova.length < 6) return res.status(400).json({ erro: 'A senha nova precisa ter pelo menos 6 caracteres.' });
      if (nova === String(body.atual || '')) return res.status(400).json({ erro: 'Escolha uma senha diferente da atual.' });
      user.salt = crypto.randomBytes(16).toString('hex');
      user.hash = hashSenha(nova, user.salt);
      user.senhaTrocadaEm = agora();
      delete user.trocarSenha;
      await redis(['HSET', K.usuarios, eu.usuario, JSON.stringify(user)]);
      await registrarLog(`${eu.nome} (${eu.usuario}) trocou a própria senha`);
      return res.status(200).json({ ok: true });
    }

    // ---------- painel de usuários (só administradores) ----------
    if (acao === 'usuarios' && req.method === 'GET') {
      if (!eu.admin) return res.status(403).json({ erro: 'Só administradores podem ver os usuários.' });
      const arr = (await redis(['HGETALL', K.usuarios])) || [];
      const fixos = EQUIPE.adminsFixos();
      const admins = await EQUIPE.listaAdmins();
      const lista = [];
      for (let i = 0; i < arr.length; i += 2) {
        try {
          const u = JSON.parse(arr[i + 1]);
          lista.push({
            usuario: u.usuario, nome: u.nome, email: u.email || '', criadoEm: u.criadoEm || '', ultimoAcesso: u.ultimoAcesso || '',
            senhaTrocadaEm: u.senhaTrocadaEm || '', bloqueado: !!u.bloqueado, trocarSenha: !!u.trocarSenha, pendente: !!u.pendente,
            admin: admins.includes(u.usuario), adminFixo: fixos.includes(u.usuario), criadoPor: u.criadoPor || '',
          });
        } catch (e) {}
      }
      lista.sort((a, b) => String(a.nome).localeCompare(String(b.nome)));
      const log = ((await redis(['LRANGE', K.log, '0', '79'])) || []).map((x) => { try { return JSON.parse(x); } catch (e) { return null; } }).filter(Boolean)
        .filter((x) => /conta|senha|admin|bloque|exclu|usuário|aprov|recus/i.test(x.texto)).slice(0, 30).map((x) => ({ quando: x.quando, texto: x.texto.replace(/ — \{.*$/, '') }));
      return res.status(200).json({ usuarios: lista, eu: eu.usuario, log });
    }

    if (acao === 'usuario' && req.method === 'POST') {
      if (!eu.admin) return res.status(403).json({ erro: 'Só administradores podem alterar usuários.' });
      const op = limpa(body.op, 20);
      const senhaTemporaria = () => {
        const letras = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let s = ''; const b = crypto.randomBytes(10);
        for (let i = 0; i < 10; i++) s += letras[b[i] % letras.length];
        return s;
      };

      if (op === 'criar') {
        const nome = limpa(body.nome, 60);
        const usuario = limpa(body.usuario, 30).toLowerCase();
        const email = limpa(body.email, 120).toLowerCase();
        if (nome.length < 2) return res.status(400).json({ erro: 'Informe o nome.' });
        if (!/^[a-z0-9._-]{3,30}$/.test(usuario)) return res.status(400).json({ erro: 'Usuário deve ter de 3 a 30 letras ou números, sem espaço e sem acento.' });
        if (email && !EMAIL_RE.test(email)) return res.status(400).json({ erro: 'E-mail inválido.' });
        if (email && (await redis(['HGET', K.emails, email]))) return res.status(409).json({ erro: 'Esse e-mail já está em outra conta.' });
        const senha = senhaTemporaria();
        const salt = crypto.randomBytes(16).toString('hex');
        const user = { usuario, nome, email, salt, hash: hashSenha(senha, salt), criadoEm: agora(), criadoPor: eu.nome, trocarSenha: true };
        const criado = await redis(['HSETNX', K.usuarios, usuario, JSON.stringify(user)]);
        if (!criado) return res.status(409).json({ erro: 'Esse usuário já existe.' });
        if (email) await redis(['HSET', K.emails, email, usuario]);
        if (body.admin) await redis(['SADD', 'impl:admins', usuario]);
        await registrarLog(`${eu.nome} criou a conta de ${nome} (${usuario})`);
        return res.status(201).json({ ok: true, usuario, senha });
      }

      const alvo = limpa(body.usuario, 30).toLowerCase();
      const raw = alvo && (await redis(['HGET', K.usuarios, alvo]));
      if (!raw) return res.status(404).json({ erro: 'Usuário não encontrado.' });
      const user = JSON.parse(raw);
      const fixo = EQUIPE.adminsFixos().includes(alvo);
      const proprio = alvo === eu.usuario;

      if (op === 'novasenha') {
        const senha = senhaTemporaria();
        user.salt = crypto.randomBytes(16).toString('hex');
        user.hash = hashSenha(senha, user.salt);
        user.trocarSenha = true;
        user.senhaTrocadaEm = agora();
        await redis(['HSET', K.usuarios, alvo, JSON.stringify(user)]);
        await redis(['DEL', K.tentativas(alvo)]);
        await registrarLog(`${eu.nome} gerou uma senha nova para ${user.nome} (${alvo})`);
        return res.status(200).json({ ok: true, senha });
      }
      if (op === 'aprovar') {
        delete user.pendente;
        user.aprovadoPor = eu.nome; user.aprovadoEm = agora();
        await redis(['HSET', K.usuarios, alvo, JSON.stringify(user)]);
        await registrarLog(`${eu.nome} aprovou a conta de ${user.nome} (${alvo})`);
        return res.status(200).json({ ok: true });
      }
      if (op === 'recusar') {
        if (!user.pendente) return res.status(400).json({ erro: 'Essa conta já foi aprovada. Use Bloquear ou Excluir.' });
        await redis(['HDEL', K.usuarios, alvo]);
        if (user.email) await redis(['HDEL', K.emails, user.email]);
        await registrarLog(`${eu.nome} recusou a conta de ${user.nome} (${alvo})`);
        return res.status(200).json({ ok: true });
      }
      if (op === 'bloquear' || op === 'desbloquear') {
        if (proprio) return res.status(400).json({ erro: 'Você não pode bloquear a sua própria conta.' });
        if (fixo && op === 'bloquear') return res.status(400).json({ erro: 'Este administrador é fixo (definido no Vercel) e não pode ser bloqueado.' });
        user.bloqueado = op === 'bloquear';
        await redis(['HSET', K.usuarios, alvo, JSON.stringify(user)]);
        await registrarLog(`${eu.nome} ${user.bloqueado ? 'bloqueou' : 'desbloqueou'} ${user.nome} (${alvo})`);
        return res.status(200).json({ ok: true });
      }
      if (op === 'admin' || op === 'removeradmin') {
        if (op === 'removeradmin' && fixo) return res.status(400).json({ erro: 'Este administrador é fixo (variável ADMINS_IMPLANTACAO no Vercel). Para remover, tire o nome de lá.' });
        if (op === 'removeradmin' && proprio) return res.status(400).json({ erro: 'Você não pode tirar o seu próprio acesso de administrador.' });
        await redis([op === 'admin' ? 'SADD' : 'SREM', 'impl:admins', alvo]);
        await registrarLog(`${eu.nome} ${op === 'admin' ? 'deu' : 'tirou'} acesso de administrador ${op === 'admin' ? 'para' : 'de'} ${user.nome} (${alvo})`);
        return res.status(200).json({ ok: true });
      }
      if (op === 'editar') {
        const nome = limpa(body.nome, 60);
        const email = limpa(body.email, 120).toLowerCase();
        if (nome.length < 2) return res.status(400).json({ erro: 'Informe o nome.' });
        if (email && !EMAIL_RE.test(email)) return res.status(400).json({ erro: 'E-mail inválido.' });
        if (email && email !== user.email) {
          const dono = await redis(['HGET', K.emails, email]);
          if (dono && dono !== alvo) return res.status(409).json({ erro: 'Esse e-mail já está em outra conta.' });
        }
        if (user.email && user.email !== email) await redis(['HDEL', K.emails, user.email]);
        user.nome = nome; user.email = email;
        await redis(['HSET', K.usuarios, alvo, JSON.stringify(user)]);
        if (email) await redis(['HSET', K.emails, email, alvo]);
        await registrarLog(`${eu.nome} editou os dados de ${nome} (${alvo})`);
        return res.status(200).json({ ok: true });
      }
      if (op === 'excluir') {
        if (proprio) return res.status(400).json({ erro: 'Você não pode excluir a sua própria conta.' });
        if (fixo) return res.status(400).json({ erro: 'Este administrador é fixo (definido no Vercel) e não pode ser excluído.' });
        await redis(['HDEL', K.usuarios, alvo]);
        if (user.email) await redis(['HDEL', K.emails, user.email]);
        await redis(['SREM', 'impl:admins', alvo]);
        await registrarLog(`${eu.nome} excluiu a conta de ${user.nome} (${alvo})`);
        return res.status(200).json({ ok: true });
      }
      return res.status(400).json({ erro: 'Operação desconhecida.' });
    }

    // cadastrar ou trocar o e-mail da própria conta (contas antigas não tinham e-mail)
    if (acao === 'meuemail' && req.method === 'POST') {
      const email = limpa(body.email, 120).toLowerCase();
      if (!EMAIL_RE.test(email)) return res.status(400).json({ erro: 'Informe um e-mail válido.' });
      const dono = await redis(['HGET', K.emails, email]);
      if (dono && dono !== eu.usuario) return res.status(409).json({ erro: 'Esse e-mail já está em outra conta.' });
      const raw = await redis(['HGET', K.usuarios, eu.usuario]);
      const user = JSON.parse(raw);
      if (user.email && user.email !== email) await redis(['HDEL', K.emails, user.email]);
      user.email = email;
      await redis(['HSET', K.usuarios, eu.usuario, JSON.stringify(user)]);
      await redis(['HSET', K.emails, email, eu.usuario]);
      return res.status(200).json({ ok: true, email });
    }

    // ---------- acessos de ferramentas da equipe (página Procedimentos) ----------
    // Ficam no banco, nunca no código. Qualquer pessoa logada vê; só administrador altera.
    if (acao === 'acessos') {
      if (req.method === 'GET') {
        let itens = [];
        try { itens = JSON.parse((await redis(['GET', K.acessos])) || '[]'); } catch (e) { itens = []; }
        return res.status(200).json({ itens: Array.isArray(itens) ? itens : [], podeEditar: !!eu.admin });
      }
      if (req.method === 'PUT') {
        if (!eu.admin) return res.status(403).json({ erro: 'Só administradores podem alterar os acessos.' });
        const lista = Array.isArray(body.itens) ? body.itens.slice(0, 40) : [];
        const itens = lista.map((x) => ({
          titulo: limpa(x && x.titulo, 80), link: limpa(x && x.link, 300),
          usuario: limpa(x && x.usuario, 120), senha: limpa(x && x.senha, 120), obs: limpa(x && x.obs, 300)
        })).filter((x) => x.titulo);
        await redis(['SET', K.acessos, JSON.stringify(itens)]);
        await registrarLog(`${eu.nome} atualizou os acessos da equipe`);
        return res.status(200).json({ itens, podeEditar: true });
      }
      return res.status(405).json({ erro: 'Método não permitido.' });
    }

    // ---------- questões (status) criadas pela equipe ----------
    if (acao === 'status-opcoes') {
      let opcoes = [];
      try { opcoes = JSON.parse((await redis(['GET', K.statusOpcoes])) || '[]'); } catch (e) { opcoes = []; }
      if (!Array.isArray(opcoes)) opcoes = [];
      if (req.method === 'GET') return res.status(200).json({ opcoes });
      const nome = limpa(body.nome, 60);
      if (!nome) return res.status(400).json({ erro: 'Escreva o nome da questão.' });
      const igual = (x) => String(x.nome).toLowerCase() === nome.toLowerCase();
      if (req.method === 'POST') {
        if (opcoes.some(igual)) return res.status(200).json({ opcoes });
        if (opcoes.length >= 60) return res.status(400).json({ erro: 'Limite de 60 questões. Peça para um administrador apagar alguma.' });
        opcoes.push({ nome, criadoPor: eu.nome, criadoEm: agora() });
        await redis(['SET', K.statusOpcoes, JSON.stringify(opcoes)]);
        await registrarLog(`${eu.nome} criou a questão "${nome}"`);
        return res.status(201).json({ opcoes });
      }
      if (req.method === 'DELETE') {
        const alvo = opcoes.find(igual);
        if (!alvo) return res.status(200).json({ opcoes });
        if (!eu.admin && alvo.criadoPor !== eu.nome) return res.status(403).json({ erro: 'Só um administrador ou quem criou pode apagar essa questão.' });
        opcoes = opcoes.filter((x) => !igual(x));
        await redis(['SET', K.statusOpcoes, JSON.stringify(opcoes)]);
        await registrarLog(`${eu.nome} apagou a questão "${nome}"`);
        return res.status(200).json({ opcoes });
      }
      return res.status(405).json({ erro: 'Método não permitido.' });
    }

    // ---------- alarmes pessoais "chamar o cliente": cada usuário só vê e só é avisado dos próprios ----------
    if (acao === 'alarmes') {
      const chave = 'impl:alarmes:' + eu.usuario;
      const lerTodos = async () => {
        const arr = (await redis(['HGETALL', chave])) || []; const out = [];
        for (let i = 0; i < arr.length; i += 2) { try { out.push(JSON.parse(arr[i + 1])); } catch (e) {} }
        return out.sort((a, b) => a.quando - b.quando);
      };
      if (req.method === 'GET') return res.status(200).json({ alarmes: await lerTodos(), agora: Date.now() });
      if (req.method === 'POST') {
        const lista = limpa(body.lista, 20), cat = limpa(body.cat, 40), clienteId = limpa(body.clienteId, 40);
        const quando = Number(body.quando);
        if (!clienteId || !lista) return res.status(400).json({ erro: 'Cliente inválido.' });
        if (!Number.isFinite(quando) || quando < Date.now() - 60e3 || quando > Date.now() + 366 * 86400e3) return res.status(400).json({ erro: 'Escolha um dia e horário no futuro.' });
        const id = (lista + '-' + (cat || '') + '-' + clienteId).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 100);
        const al = { id, lista, cat, clienteId, email: limpa(body.email, 200), telefone: limpa(body.telefone, 40), aba: limpa(body.aba, 60),
          nota: limpa(body.nota, 300), quando, criadoEm: agora() };
        await redis(['HSET', chave, id, JSON.stringify(al)]);
        return res.status(200).json({ alarme: al, alarmes: await lerTodos() });
      }
      if (req.method === 'PATCH') {
        const id = limpa(body.id, 100), raw = await redis(['HGET', chave, id]);
        if (!raw) return res.status(404).json({ erro: 'Alarme não encontrado.' });
        const al = JSON.parse(raw); const quando = Number(body.quando);
        if (!Number.isFinite(quando)) return res.status(400).json({ erro: 'Horário inválido.' });
        al.quando = quando; al.adiadoEm = agora();
        await redis(['HSET', chave, id, JSON.stringify(al)]);
        return res.status(200).json({ alarme: al, alarmes: await lerTodos() });
      }
      if (req.method === 'DELETE') {
        await redis(['HDEL', chave, limpa(body.id, 100)]);
        return res.status(200).json({ alarmes: await lerTodos() });
      }
      return res.status(405).json({ erro: 'Método não permitido.' });
    }

    if (acao === 'sair' && req.method === 'POST') {
      await redis(['DEL', K.sessao(eu.token)]);
      return res.status(200).json({ ok: true });
    }

    // ---------- importar lista colada (só administradores): ignora quem já está na lista ----------
    if (acao === 'importar-lista' && req.method === 'POST') {
      if (!eu.admin) return res.status(403).json({ erro: 'Só administradores podem importar listas.' });
      const itens = Array.isArray(body.itens) ? body.itens.slice(0, 2000) : [];
      if (!itens.length) return res.status(400).json({ erro: 'Nenhum cliente na lista.' });
      const r = await importarItens(itens, eu.nome + ' (importação de lista)');
      await registrarLog(`${eu.nome} importou uma lista: ${r.novos} novo(s), ${r.ignorados} já estavam na lista`);
      return res.status(200).json(r);
    }
    // ---------- busca automática no relatório do WhatsMenu ----------
    if (acao === 'sync-relatorio' && req.method === 'POST') {
      if (!eu.admin) return res.status(403).json({ erro: 'Só administradores.' });
      const r = await sincronizarRelatorio(eu.nome);
      return res.status(r.erro ? 502 : 200).json(r);
    }
    if (acao === 'sync-status' && req.method === 'GET') {
      const raw = await redis(['GET', 'impl:sync:ultimo']);
      return res.status(200).json({ ultimo: raw ? JSON.parse(raw) : null, configurado: !!(process.env.WM_RELATORIO_EMAIL && process.env.WM_RELATORIO_SENHA) });
    }

    // ---------- ações em massa por mês (só administradores) ----------
    // POST {mes:'2026-10', aba, statusFiltro ('' = todos, '__sem__' = sem status), op:'excluir'|'status', novoStatus}
    if (acao === 'clientes-mes' && req.method === 'POST') {
      if (!eu.admin) return res.status(403).json({ erro: 'Só administradores podem alterar ou excluir clientes por mês.' });
      const mes = limpa(body.mes, 7);
      if (!/^\d{4}-\d{2}$/.test(mes)) return res.status(400).json({ erro: 'Escolha o mês.' });
      const op = body.op === 'excluir' ? 'excluir' : body.op === 'status' ? 'status' : '';
      if (!op) return res.status(400).json({ erro: 'Escolha o que fazer.' });
      const abaSel = limpa(body.aba, 40);
      const stFiltro = limpa(body.statusFiltro, 60);
      const arr = (await redis(['HGETALL', K.clientes])) || [];
      const alvo = [];
      for (let i = 0; i < arr.length; i += 2) {
        let x; try { x = comAba(JSON.parse(arr[i + 1])); } catch (e) { continue; }
        if (String(x.dataEntrada || '').slice(0, 7) !== mes) continue;
        if (abaSel && (x.aba || ABAS[0]) !== abaSel) continue;
        if (stFiltro === '__sem__' ? !!x.status : (stFiltro && (x.status || '') !== stFiltro)) continue;
        alvo.push({ id: arr[i], raw: arr[i + 1], item: x });
      }
      if (!alvo.length) return res.status(200).json({ ok: true, total: 0 });
      if (op === 'excluir') {
        const copia = 'impl:lixeira:mes:' + mes + ':' + Date.now();
        await redis(['HSET', copia, ...alvo.flatMap((a) => [a.id, a.raw])]);
        await redis(['EXPIRE', copia, String(90 * 86400)]);
        await redis(['HDEL', K.clientes, ...alvo.map((a) => a.id)]);
        await registrarLog(`${eu.nome} excluiu ${alvo.length} cliente(s) de ${mes} (cópia de segurança: ${copia})`);
        return res.status(200).json({ ok: true, total: alvo.length, copia });
      }
      const novo = limpa(body.novoStatus, 60);
      const quando = agora();
      const cmd = ['HSET', K.clientes];
      let mudou = 0;
      for (const a of alvo) {
        const x = a.item;
        if ((x.status || '') === novo) continue;
        x.hist = [{ campo: NOMES_CAMPOS.status, de: x.status || '', para: novo, quem: eu.nome + ' (em massa)', quando }, ...(x.hist || [])].slice(0, 50);
        x.status = novo; x.atualizadoPor = eu.nome + ' (em massa)'; x.atualizadoEm = quando;
        cmd.push(a.id, JSON.stringify(x)); mudou++;
      }
      if (mudou) await redis(cmd);
      await registrarLog(`${eu.nome} mudou o status de ${mudou} cliente(s) de ${mes} para "${novo || 'Sem status'}"`);
      return res.status(200).json({ ok: true, total: mudou });
    }

    // ---------- clientes ----------
    if (acao !== 'clientes') return res.status(404).json({ erro: 'Ação desconhecida.' });

    if (req.method === 'GET') {
      await importarPlanilha();
      const arr = (await redis(['HGETALL', K.clientes])) || [];
      const lista = [];
      for (let i = 0; i < arr.length; i += 2) {
        try { lista.push(comAba(JSON.parse(arr[i + 1]))); } catch (e) {}
      }
      lista.sort((a, b) =>
        String(b.dataEntrada).localeCompare(String(a.dataEntrada)) || String(b.criadoEm).localeCompare(String(a.criadoEm)) || String(a.id).localeCompare(String(b.id)));
      return res.status(200).json({ clientes: lista, abas: ABAS, eu: { usuario: eu.usuario, nome: eu.nome, admin: eu.admin } });
    }

    if (req.method === 'POST') {
      const item = {
        id: novoId(),
        aba: ABAS.includes(body.aba) ? body.aba : ABAS[0],
        dataEntrada: limpa(body.dataEntrada, 10),
        email: limpa(body.email, 200),
        telefone: limpa(body.telefone, 40),
        status: limpa(body.status, 60),
        falta: limpa(body.falta, 4000),
        criadoPor: eu.nome, criadoEm: agora(), atualizadoPor: eu.nome, atualizadoEm: agora(), hist: [],
      };
      if (!item.email && !item.telefone) return res.status(400).json({ erro: 'Preencha o e-mail ou o telefone.' });
      if (item.dataEntrada && !/^\d{4}-\d{2}-\d{2}$/.test(item.dataEntrada)) return res.status(400).json({ erro: 'Data inválida.' });
      await redis(['HSET', K.clientes, item.id, JSON.stringify(item)]);
      await registrarLog(`${eu.nome} adicionou ${item.email || item.telefone}`);
      return res.status(201).json({ cliente: item });
    }

    if (req.method === 'PATCH') {
      const id = limpa(body.id, 40);
      const raw = id && (await redis(['HGET', K.clientes, id]));
      if (!raw) return res.status(404).json({ erro: 'Cliente não encontrado. Atualize a página.' });
      const item = comAba(JSON.parse(raw));
      const max = { aba: 40, dataEntrada: 10, email: 200, telefone: 40, status: 60, falta: 4000 };
      const mudancas = [];
      for (const campo of CAMPOS) {
        if (!(campo in body)) continue;
        const novo = limpa(body[campo], max[campo]);
        if (campo === 'aba' && !ABAS.includes(novo)) continue;
        if (novo === (item[campo] || '')) continue;
        mudancas.push({ campo: NOMES_CAMPOS[campo], de: item[campo] || '', para: novo });
        item[campo] = novo;
      }
      if (!mudancas.length) return res.status(200).json({ cliente: item });
      if (!item.email && !item.telefone) return res.status(400).json({ erro: 'O cliente precisa ter e-mail ou telefone.' });

      item.atualizadoPor = eu.nome;
      item.atualizadoEm = agora();
      item.hist = [...mudancas.map((m) => ({ ...m, quem: eu.nome, quando: item.atualizadoEm })), ...(item.hist || [])].slice(0, 50);
      await redis(['HSET', K.clientes, id, JSON.stringify(item)]);
      return res.status(200).json({ cliente: item });
    }

    if (req.method === 'DELETE') {
      if (!eu.admin) return res.status(403).json({ erro: 'Só administradores podem excluir clientes.' });
      const id = limpa(body.id, 40);
      const raw = id && (await redis(['HGET', K.clientes, id]));
      if (!raw) return res.status(200).json({ ok: true });
      const item = JSON.parse(raw);
      await redis(['HDEL', K.clientes, id]);
      await registrarLog(`${eu.nome} excluiu ${item.email || item.telefone} — ${raw}`);
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, PATCH, DELETE');
    return res.status(405).json({ erro: 'Método não permitido.' });
  } catch (e) {
    return res.status(500).json({ erro: 'Não foi possível acessar o banco agora. Tente de novo em instantes.' });
  }
};
module.exports.loginWhatsMenu = loginWhatsMenu;
