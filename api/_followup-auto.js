// Follow-up automático: quando um atendimento é ENCERRADO na TousChat, cria o follow-up no Grove FollowUp.
// Não é rota da API (arquivo com "_"). É chamado pelo webhook da TousChat que já existe em /api/agendamento?acao=touschat-webhook.
//
// Variáveis na Vercel:
//   FOLLOWUP_AUTO         -> "teste" (só registra o que faria, NÃO cria) | "ligado" (cria de verdade). Sem ela, fica desligado.
//   FOLLOWUP_ATENDENTES   -> nomes do atendente na TousChat, separados por vírgula (padrão: braga)
//   FOLLOWUP_ATTENDEE_ID  -> seu id no Grove FollowUp (padrão: 1007705)
//   FOLLOWUP_ATTENDEE_NOME-> nome que aparece no follow-up (padrão: Felipe Braga)
//   FOLLOWUP_PREFIXO      -> texto no começo do título (padrão: "[auto] "; coloque "-" para não usar)
//   Já existentes: TOUSCHAT_TOKEN, WM_RELATORIO_EMAIL, WM_RELATORIO_SENHA, GEMINI_API_KEY, GEMINI_MODEL
//
// Regras (pedidas pelo Braga):
//   - só atendimento encerrado e do atendente configurado
//   - sem e-mail do contato: não faz nada
//   - cliente procurado no WhatsMenu SOMENTE pelo e-mail
//   - pode criar mais de um follow-up no mesmo dia (o assunto pode ser outro)
//   - se o caso virou chamado para o TI: não cria follow-up, só registra o aviso (loja, e-mail, telefone, nº do chamado)

const crypto = require('crypto');
const { redis, limpa } = require('./_equipe.js');

const TC = 'https://api.app.tous.chat';
const WM_SITE = 'https://new.whatsmenu.com.br';
const WM_LEGACY = 'https://legacy2.whatsmenu.com.br';
const FOLLOW = 'https://follow.whatsmenu.com.br';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const LOG = 'fu:auto:log';

const modo = () => String(process.env.FOLLOWUP_AUTO || '').trim().toLowerCase(); // '', 'teste', 'ligado'
const semAcento = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const atendentes = () => String(process.env.FOLLOWUP_ATENDENTES || 'braga').split(',').map((x) => semAcento(x).trim()).filter(Boolean);
const prefixo = () => { const p = process.env.FOLLOWUP_PREFIXO; return p === '-' ? '' : (p == null ? '[auto] ' : p); };

async function registrar(item) {
  const reg = Object.assign({ id: crypto.randomBytes(5).toString('hex'), quando: Date.now(), modo: modo() || 'desligado' }, item);
  try { await redis(['LPUSH', LOG, JSON.stringify(reg)]); await redis(['LTRIM', LOG, '0', '299']); } catch (e) {}
  return reg;
}
async function ultimos(n) {
  const l = (await redis(['LRANGE', LOG, '0', String((n || 100) - 1)])) || [];
  return l.map((x) => { try { return JSON.parse(x); } catch (e) { return null; } }).filter(Boolean);
}

// ---------- TousChat ----------
async function tc(caminho) {
  const r = await fetch(TC + caminho, { headers: { Authorization: 'Bearer ' + (process.env.TOUSCHAT_TOKEN || ''), Accept: 'application/json' } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error('TousChat respondeu ' + r.status + ' em ' + caminho.split('?')[0]);
  return j;
}
// o evento de encerramento: SESSION_UPDATE em que o status muda para concluído
function ehEncerramento(b) {
  if (!b || b.eventType !== 'SESSION_UPDATE' || !b.content) return false;
  const s = b.content;
  const mud = ((b.changeMetadata || {}).changes || []).filter(Boolean);
  const mudouStatus = mud.some((m) => /^(status|endat)$/i.test(String(m.property || '')));
  const concluido = /complet|finish|finaliz|conclu|closed|encerr/i.test(String(s.status || '')) || !!s.endAt;
  return mudouStatus && concluido;
}
function dadosDaSessao(s) {
  const ct = s.contactDetails || {}, ag = s.agentDetails || {};
  return {
    sessao: limpa(s.id, 60), protocolo: limpa(s.number, 30), contatoId: limpa(s.contactId || ct.id, 60),
    nome: limpa(ct.name, 80), email: limpa(ct.email, 120).toLowerCase(), telefone: String(ct.phonenumber || '').replace(/\D/g, '').slice(0, 15),
    atendente: limpa(ag.name || ag.fullName || ag.displayName || '', 80),
  };
}
async function emailDoContato(contatoId) {
  if (!contatoId) return '';
  try { const c = await tc('/core/v1/contact/' + encodeURIComponent(contatoId)); return limpa(c.email, 120).toLowerCase(); } catch (e) { return ''; }
}
async function mensagens(sessao) {
  const itens = [];
  for (let p = 1; p <= 5; p++) {
    const j = await tc('/chat/v1/message?sessionId=' + encodeURIComponent(sessao) + '&pageNumber=' + p + '&pageSize=100');
    const lote = Array.isArray(j) ? j : (j.items || j.data || []);
    itens.push(...lote);
    if (!j.hasMorePages || !lote.length) break;
  }
  itens.sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')));
  const quem = (m) => {
    const d = String(m.direction || m.origin || '').toUpperCase();
    if (/TO_HUB|INBOUND|RECEIVED|^IN$/.test(d)) return 'CLIENTE';
    if (/FROM_HUB|OUTBOUND|SENT|^OUT$/.test(d)) return 'SUPORTE';
    return (m.fromMe || m.userId || m.agentId || m.senderUserId) ? 'SUPORTE' : 'CLIENTE';
  };
  return itens.map((m) => {
    const t = m.text || m.body || m.message || m.content || (m.type && !/text/i.test(m.type) ? '[' + m.type + ']' : '');
    return t ? quem(m) + ': ' + String(t).replace(/\s+/g, ' ').slice(0, 700) : null;
  }).filter(Boolean).join('\n').slice(-14000);
}

// ---------- WhatsMenu: usa o MESMO login do relatório (api/implantacao.js) ----------
async function sessaoWhatsMenu() { return require('./implantacao.js').loginWhatsMenu(); }
// mesma chamada do botão "Buscar" (por e-mail) do ADM
async function clientePorEmail(email) {
  const u = await sessaoWhatsMenu();
  // tenta cada token que a sessão tiver (o ADM antigo pode usar um diferente do relatório)
  const campos = Object.keys(u).filter((k) => typeof u[k] === 'string' && u[k].length > 20 && /token|jwt|access/i.test(k));
  const tentativas = [];
  for (const k of campos) {
    for (const forma of ['bearer', 'puro']) {
      const r = await fetch(WM_LEGACY + '/adm/user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/plain, */*', Authorization: (forma === 'bearer' ? 'Bearer ' : '') + u[k], 'User-Agent': UA, Origin: WM_SITE, Referer: WM_SITE + '/' },
        body: JSON.stringify({ user: email, type: 'email' }),
      });
      const txt = await r.text().catch(() => '');
      let j = null; try { j = JSON.parse(txt); } catch (e) {}
      if (r.ok && j && j.user) return { id: j.user.id, slug: (j.profile || {}).slug || '', loja: (j.profile || {}).name || j.user.name || '' };
      if (r.ok && j) return null; // respondeu, mas não achou
      const cf = /cloudflare|attention required|just a moment|cf-ray/i.test(txt) ? ' [bloqueio Cloudflare]' : '';
      tentativas.push(k + '/' + forma + '=' + r.status + cf);
      if (r.status !== 401 && r.status !== 403) break;
    }
  }
  // o ADM antigo (legacy2) bloqueia chamadas de servidor (Cloudflare): procura no relatório de ativação (two.whatsmenu, que funciona)
  const doRelatorio = await clienteNoRelatorio(u, email).catch(() => null);
  if (doRelatorio) return doRelatorio;
  throw new Error('Busca do cliente no WhatsMenu falhou (' + (tentativas.join(', ') || 'a sessão não tem token') + '). Também não está no relatório de ativação dos últimos 120 dias.');
}
async function clienteNoRelatorio(u, email) {
  const tk = u.v3Token; if (!tk) return null;
  const fim = new Date(Date.now() - 3 * 3600e3), ini = new Date(fim.getTime() - 120 * 86400e3);
  const filters = { startDate: ini.toISOString().slice(0, 10), finalDate: fim.toISOString().slice(0, 10) };
  for (let page = 1; page <= 40; page++) {
    const r = await fetch('https://two.whatsmenu.com.br/dashboard/reports/implemented-reports/' + page, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/plain, */*', Authorization: 'Bearer ' + tk, 'User-Agent': UA, Origin: WM_SITE, Referer: WM_SITE + '/adm/report/implemented-reports' },
      body: JSON.stringify({ filters, page }),
    });
    if (!r.ok) return null;
    const j = await r.json(); const us = (j && j.users) || {};
    const x = (us.data || []).find((c) => String(c.email || '').trim().toLowerCase() === email);
    if (x) {
      const perfil = x.profile || (Array.isArray(x.profiles) ? x.profiles[0] : null) || {};
      const id = x.id || x.userId || x.user_id || perfil.userId;
      if (!id) throw new Error('Achei no relatório, mas sem o ID do cliente (campos: ' + Object.keys(x).slice(0, 15).join(',') + ').');
      return { id, slug: perfil.slug || x.slug || '', loja: perfil.name || x.name || '' };
    }
    const m = us.meta || {}; if (!m.lastPage || page >= m.lastPage) break;
  }
  return null;
}

// ---------- Grove FollowUp ----------
async function motivos() {
  try {
    const c = await redis(['GET', 'fu:motivos']);
    if (c) return JSON.parse(c);
  } catch (e) {}
  try {
    const r = await fetch(FOLLOW + '/reasons', { headers: { Accept: 'application/json', Origin: WM_SITE, Referer: WM_SITE + '/' } });
    const j = await r.json().catch(() => null);
    const lista = (Array.isArray(j) ? j : ((j && (j.data || j.reasons)) || [])).map((x) => ({ id: x.id, nome: limpa(x.name || x.title || x.description, 80) })).filter((x) => x.id && x.nome);
    if (lista.length) await redis(['SET', 'fu:motivos', JSON.stringify(lista), 'EX', '86400']);
    return lista;
  } catch (e) { return []; }
}
async function criarFollowup(f) {
  const corpo = {
    user_id: 1, title: f.titulo, description: f.descricao,
    external_attendee_id: Number(process.env.FOLLOWUP_ATTENDEE_ID || 1007705),
    external_costummer_id: Number(f.clienteId),
    reasons_ids: f.motivos || [],
    controls: { attendee_name: process.env.FOLLOWUP_ATTENDEE_NOME || 'Felipe Braga', costummer_slug: f.slug || '' },
  };
  const r = await fetch(FOLLOW + '/attendances', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json', Origin: WM_SITE, Referer: WM_SITE + '/' }, body: JSON.stringify(corpo),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error('FollowUp respondeu ' + r.status);
  return j;
}

// ---------- IA (Gemini, a mesma chave do assistente do guia) ----------
async function resumirComIA(conversa, loja, listaMotivos) {
  if (!process.env.GEMINI_API_KEY) throw new Error('Falta GEMINI_API_KEY na Vercel.');
  const sistema = 'Você é do suporte técnico da WhatsMenu (sistema de cardápio digital, PDV e delivery) e registra follow-ups de atendimento.\n' +
    'Leia a conversa e responda SOMENTE um JSON: {"chamado": boolean, "numero_chamado": string|null, "titulo": string, "descricao": string, "motivos": number[], "resolvido": boolean}\n' +
    'Regras:\n' +
    '- "titulo": no máximo 12 palavras, direto, dizendo o assunto (ex.: "Impressora não imprime pedidos automaticamente no desktop").\n' +
    '- "descricao": no máximo 3 linhas curtas: o que o cliente relatou, o que foi feito e como ficou.\n' +
    '- "chamado": true se o suporte abriu/mencionou chamado (card) para o TI ou o caso ficou dependendo de correção do TI; extraia o número se houver.\n' +
    '- "motivos": 1 ou 2 ids da lista de motivos que melhor se encaixam; [] se nenhum servir.\n' +
    '- "resolvido": true só se o problema ficou resolvido no próprio atendimento.\n' +
    '- Português do Brasil. Não invente nada que não esteja na conversa.\n' +
    (listaMotivos.length ? 'Motivos disponíveis (id - nome):\n' + listaMotivos.map((m) => m.id + ' - ' + m.nome).join('\n') : 'Não há lista de motivos: use [].');
  const modelo = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(modelo) + ':generateContent', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: sistema }] },
      contents: [{ role: 'user', parts: [{ text: 'Loja: ' + (loja || '-') + '\nConversa:\n' + conversa }] }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 800, responseMimeType: 'application/json' },
    }),
  });
  const j = await r.json().catch(() => ({}));
  const txt = (((j.candidates || [])[0] || {}).content || {}).parts ? j.candidates[0].content.parts.map((p) => p.text || '').join('') : '';
  let ia; try { ia = JSON.parse(txt); } catch (e) { throw new Error('A IA não devolveu um resumo válido (status ' + r.status + ').'); }
  const ids = new Set(listaMotivos.map((m) => Number(m.id)));
  return {
    chamado: !!ia.chamado, numeroChamado: ia.numero_chamado ? limpa(ia.numero_chamado, 20) : '',
    titulo: String(ia.titulo || '').replace(/\s+/g, ' ').trim().split(' ').slice(0, 12).join(' '),
    descricao: String(ia.descricao || '').split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 3).join('\n').slice(0, 600),
    motivos: (Array.isArray(ia.motivos) ? ia.motivos : []).map(Number).filter((n) => ids.has(n)).slice(0, 2),
    resolvido: !!ia.resolvido,
  };
}

// ---------- fluxo ----------
async function processarSessao(s, opts) {
  const base = {};
  try { return await processarSessaoInterno(s, opts || {}, base); }
  catch (e) { return registrar(Object.assign(base, { resultado: 'erro', motivo: limpa(e.message, 200) })); }
}
async function processarSessaoInterno(s, { forcar }, base) {
  const d = dadosDaSessao(s);
  Object.assign(base, { sessao: d.sessao, protocolo: d.protocolo, contato: d.nome, telefone: d.telefone, atendente: d.atendente });
  if (!forcar && !atendentes().some((a) => semAcento(d.atendente).includes(a))) return null; // não é meu: ignora sem registrar
  if (!d.email) d.email = await emailDoContato(d.contatoId);
  if (!d.email) return registrar(Object.assign(base, { resultado: 'pulado', motivo: 'Contato sem e-mail' }));
  base.email = d.email;
  const cli = await clientePorEmail(d.email);
  if (!cli) return registrar(Object.assign(base, { resultado: 'pulado', motivo: 'E-mail não encontrado no WhatsMenu' }));
  Object.assign(base, { clienteId: cli.id, slug: cli.slug, loja: cli.loja });
  const conversa = await mensagens(d.sessao);
  if (!conversa) return registrar(Object.assign(base, { resultado: 'pulado', motivo: 'Não consegui ler as mensagens do atendimento' }));
  const lista = await motivos();
  const ia = await resumirComIA(conversa, cli.loja, lista);
  const nomesMotivos = ia.motivos.map((id) => (lista.find((m) => Number(m.id) === id) || {}).nome).filter(Boolean);
  Object.assign(base, { titulo: prefixo() + ia.titulo, descricao: ia.descricao, motivos: ia.motivos, motivosNomes: nomesMotivos, resolvido: ia.resolvido });
  if (ia.chamado) return registrar(Object.assign(base, { resultado: 'chamado', numeroChamado: ia.numeroChamado, motivo: 'Virou chamado: não cria follow-up' }));
  if (modo() !== 'ligado') return registrar(Object.assign(base, { resultado: 'teste', motivo: 'Modo teste: follow-up NÃO criado' }));
  const criado = await criarFollowup({ titulo: base.titulo, descricao: base.descricao, clienteId: cli.id, slug: cli.slug, motivos: ia.motivos });
  return registrar(Object.assign(base, { resultado: 'criado', followupId: criado && criado.id, link: criado && criado.id ? 'https://followup.whatsmenu.com.br/attendances/' + criado.id : '' }));
}

// chamado pelo webhook da TousChat (com await: o webhook só responde depois)
async function aoReceberEvento(b) {
  if (!modo() || !ehEncerramento(b)) return null;
  const s = b.content || {};
  if (!s.id) return null;
  // a TousChat pode reenviar o mesmo aviso: processa cada atendimento uma vez só
  if ((await redis(['SET', 'fu:visto:' + s.id, '1', 'NX', 'EX', String(7 * 86400)])) !== 'OK') return null;
  try { return await processarSessao(s); }
  catch (e) { const d = dadosDaSessao(s); return registrar({ sessao: d.sessao, contato: d.nome, telefone: d.telefone, atendente: d.atendente, resultado: 'erro', motivo: limpa(e.message, 200) }); }
}

// teste manual pela tela: processa um atendimento pelo id da sessão (sempre respeita o modo; "teste" não cria)
async function testarSessao(id) {
  const s = await tc('/chat/v1/session/' + encodeURIComponent(id) + '?IncludeDetails=ContactDetails&IncludeDetails=AgentDetails');
  try { return await processarSessao(s, { forcar: true }); }
  catch (e) { return registrar({ sessao: id, resultado: 'erro', motivo: limpa(e.message, 200) }); }
}

module.exports = { aoReceberEvento, testarSessao, ultimos, modo, ehEncerramento };
