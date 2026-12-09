// Provas da equipe + chave para ligar/desligar a IA do guia.
// Administradores: veem o banco de provas, enviam uma prova para um ou mais usuários, acompanham as notas e ligam/desligam a IA.
// Cada usuário: vê as provas que recebeu, responde uma única vez e depois vê a correção.
// As respostas certas ficam só no servidor (api/_provas.js); a página recebe as perguntas sem gabarito.
const crypto = require('crypto');
const { redis, equipeLogada, lerBody, limpa } = require('./_equipe.js');
const PROVAS = require('./_provas.js');

const K = {
  atrib: 'provas:atrib',          // id -> { id, provaId, usuario, nome, status, enviadaPor, enviadaEm, respondidaEm, acertos, total, respostas }
  usuarios: 'impl:usuarios',
  ia: 'guia:ia:desligada',        // '1' = IA desligada
  log: 'impl:log',
};
const prova = (id) => PROVAS.find((p) => p.id === id);
const meta = (p) => ({ id: p.id, titulo: p.titulo, total: p.questoes.length, temas: [...new Set(p.questoes.map((q) => q.tema))] });

async function lerAtrib() {
  const arr = (await redis(['HGETALL', K.atrib])) || [];
  const out = [];
  for (let i = 0; i < arr.length; i += 2) { try { out.push(JSON.parse(arr[i + 1])); } catch (e) {} }
  return out.sort((a, b) => String(b.enviadaEm).localeCompare(String(a.enviadaEm)));
}
function publica(a, admin) { // o que pode ir para a tela (sem as respostas). Nota só para admin ou depois que o admin libera o resultado
  const p = prova(a.provaId);
  return { id: a.id, provaId: a.provaId, titulo: p ? p.titulo : '(prova removida)', total: a.total || (p ? p.questoes.length : 0), usuario: a.usuario, nome: a.nome,
    status: a.status, enviadaPor: a.enviadaPor, enviadaEm: a.enviadaEm, respondidaEm: a.respondidaEm || '', liberada: !!a.liberada, liberadaEm: a.liberadaEm || '',
    acertos: a.status === 'respondida' && (admin || a.liberada) ? a.acertos : null };
}
async function log(texto) {
  try { await redis(['LPUSH', K.log, JSON.stringify({ quando: new Date().toISOString(), texto })]); await redis(['LTRIM', K.log, '0', '499']); } catch (e) {}
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const acao = String((req.query && req.query.acao) || '');
  const eu = await equipeLogada(req);
  if (!eu) return res.status(401).json({ erro: 'Entre com seu login da equipe.' });
  const body = req.method === 'GET' ? {} : await lerBody(req);
  try {
    // ---------- IA do guia: ligar / desligar ----------
    if (acao === 'ia') {
      if (req.method === 'GET') return res.status(200).json({ ativa: !(await redis(['GET', K.ia])) });
      if (!eu.admin) return res.status(403).json({ erro: 'Só administradores podem ligar ou desligar a IA.' });
      const ativa = !!body.ativa;
      if (ativa) await redis(['DEL', K.ia]); else await redis(['SET', K.ia, '1']);
      await log(`${eu.nome} ${ativa ? 'ligou' : 'desligou'} a IA do guia`);
      return res.status(200).json({ ok: true, ativa });
    }

    // ---------- quantas provas a pessoa tem para fazer (selo do canto da tela) ----------
    if (acao === 'pendentes' && req.method === 'GET') {
      const minhas = (await lerAtrib()).filter((a) => a.usuario === eu.usuario);
      const n = minhas.filter((a) => a.status === 'pendente').length;
      const resultados = minhas.filter((a) => a.liberada && !a.vistaEm).length; // resultado liberado que a pessoa ainda não abriu
      return res.status(200).json({ total: minhas.length, pendentes: n, resultados, admin: !!eu.admin });
    }

    // ---------- lista: admin vê tudo; usuário vê as dele ----------
    if (acao === 'lista' && req.method === 'GET') {
      const todas = await lerAtrib();
      const minhas = todas.filter((a) => a.usuario === eu.usuario).map((a) => publica(a, false));
      if (!eu.admin) return res.status(200).json({ admin: false, minhas });
      const arr = (await redis(['HGETALL', K.usuarios])) || [];
      const usuarios = [];
      for (let i = 0; i < arr.length; i += 2) {
        try { const u = JSON.parse(arr[i + 1]); if (!u.bloqueado && !u.pendente) usuarios.push({ usuario: u.usuario, nome: u.nome || u.usuario }); } catch (e) {}
      }
      usuarios.sort((a, b) => a.nome.localeCompare(b.nome));
      return res.status(200).json({ admin: true, minhas, provas: PROVAS.map(meta), usuarios, atribuicoes: todas.map((a) => publica(a, true)) });
    }

    // ---------- admin: ver uma prova inteira, com gabarito ----------
    if (acao === 'ver' && req.method === 'GET') {
      if (!eu.admin) return res.status(403).json({ erro: 'Só administradores.' });
      const p = prova(limpa(req.query.id, 40));
      if (!p) return res.status(404).json({ erro: 'Prova não encontrada.' });
      return res.status(200).json({ prova: p });
    }

    // ---------- admin: enviar uma prova para usuários ----------
    if (acao === 'enviar' && req.method === 'POST') {
      if (!eu.admin) return res.status(403).json({ erro: 'Só administradores podem enviar provas.' });
      const p = prova(limpa(body.provaId, 40));
      if (!p) return res.status(400).json({ erro: 'Escolha a prova.' });
      const alvos = [...new Set((Array.isArray(body.usuarios) ? body.usuarios : []).map((u) => limpa(u, 40)).filter(Boolean))].slice(0, 50);
      if (!alvos.length) return res.status(400).json({ erro: 'Escolha pelo menos um usuário.' });
      const todas = await lerAtrib();
      const cmd = ['HSET', K.atrib]; const enviados = []; const jaTinha = [];
      for (const u of alvos) {
        const raw = await redis(['HGET', K.usuarios, u]);
        if (!raw) continue;
        let nome = u; try { nome = JSON.parse(raw).nome || u; } catch (e) {}
        if (todas.some((a) => a.usuario === u && a.provaId === p.id && a.status === 'pendente')) { jaTinha.push(nome); continue; }
        const id = crypto.randomBytes(6).toString('hex');
        cmd.push(id, JSON.stringify({ id, provaId: p.id, usuario: u, nome, status: 'pendente', enviadaPor: eu.nome, enviadaEm: new Date().toISOString(), total: p.questoes.length }));
        enviados.push(nome);
      }
      if (enviados.length) { await redis(cmd); await log(`${eu.nome} enviou a prova "${p.titulo}" para ${enviados.join(', ')}`); }
      return res.status(200).json({ ok: true, enviados, jaTinha });
    }

    // ---------- admin: enviar (liberar) ou recolher o resultado para a pessoa ----------
    if (acao === 'resultado' && req.method === 'POST') {
      if (!eu.admin) return res.status(403).json({ erro: 'Só administradores podem enviar resultados.' });
      const id = limpa(body.id, 20);
      const raw = await redis(['HGET', K.atrib, id]);
      if (!raw) return res.status(404).json({ erro: 'Envio não encontrado.' });
      const a = JSON.parse(raw);
      if (a.status !== 'respondida') return res.status(409).json({ erro: 'A pessoa ainda não respondeu essa prova.' });
      const liberar = body.liberar !== false;
      a.liberada = liberar; a.liberadaEm = liberar ? new Date().toISOString() : ''; a.liberadaPor = liberar ? eu.nome : ''; delete a.vistaEm;
      await redis(['HSET', K.atrib, id, JSON.stringify(a)]);
      await log(`${eu.nome} ${liberar ? 'enviou' : 'recolheu'} o resultado da prova "${(prova(a.provaId) || {}).titulo || a.provaId}" ${liberar ? 'para' : 'de'} ${a.nome}`);
      return res.status(200).json({ ok: true, liberada: liberar });
    }

    // ---------- admin: cancelar/apagar um envio ----------
    if (acao === 'apagar' && req.method === 'POST') {
      if (!eu.admin) return res.status(403).json({ erro: 'Só administradores.' });
      const id = limpa(body.id, 20);
      const raw = await redis(['HGET', K.atrib, id]);
      if (!raw) return res.status(404).json({ erro: 'Envio não encontrado.' });
      await redis(['HDEL', K.atrib, id]);
      const a = JSON.parse(raw);
      await log(`${eu.nome} apagou o envio da prova "${(prova(a.provaId) || {}).titulo || a.provaId}" de ${a.nome}`);
      return res.status(200).json({ ok: true });
    }

    // ---------- usuário: abrir a prova para responder (sem gabarito) ----------
    if (acao === 'fazer' && req.method === 'GET') {
      const raw = await redis(['HGET', K.atrib, limpa(req.query.id, 20)]);
      if (!raw) return res.status(404).json({ erro: 'Prova não encontrada.' });
      const a = JSON.parse(raw);
      if (a.usuario !== eu.usuario) return res.status(403).json({ erro: 'Essa prova foi enviada para outra pessoa.' });
      if (a.status !== 'pendente') return res.status(409).json({ erro: 'Você já respondeu essa prova.', respondida: true });
      const p = prova(a.provaId);
      if (!p) return res.status(404).json({ erro: 'Essa prova não existe mais.' });
      return res.status(200).json({ id: a.id, titulo: p.titulo, nome: a.nome, questoes: p.questoes.map((q) => ({ tema: q.tema, pergunta: q.pergunta, opcoes: q.opcoes })) });
    }

    // ---------- usuário: entregar as respostas (uma vez só) ----------
    if (acao === 'responder' && req.method === 'POST') {
      const id = limpa(body.id, 20);
      const raw = await redis(['HGET', K.atrib, id]);
      if (!raw) return res.status(404).json({ erro: 'Prova não encontrada.' });
      const a = JSON.parse(raw);
      if (a.usuario !== eu.usuario) return res.status(403).json({ erro: 'Essa prova foi enviada para outra pessoa.' });
      if (a.status !== 'pendente') return res.status(409).json({ erro: 'Você já respondeu essa prova.' });
      const p = prova(a.provaId);
      if (!p) return res.status(404).json({ erro: 'Essa prova não existe mais.' });
      const resp = Array.isArray(body.respostas) ? body.respostas : [];
      const respostas = p.questoes.map((_, i) => { const v = Number(resp[i]); return Number.isInteger(v) && v >= 0 && v < 5 ? v : -1; });
      const acertos = p.questoes.reduce((n, q, i) => n + (respostas[i] === q.certa ? 1 : 0), 0);
      Object.assign(a, { status: 'respondida', respostas, acertos, total: p.questoes.length, respondidaEm: new Date().toISOString() });
      await redis(['HSET', K.atrib, id, JSON.stringify(a)]);
      await log(`${a.nome} respondeu a prova "${p.titulo}": ${acertos}/${p.questoes.length}`);
      // a pessoa não vê a nota agora: o resultado só aparece quando um administrador liberar
      return res.status(200).json({ ok: true, total: p.questoes.length });
    }

    // ---------- correção: o próprio usuário (depois de responder) ou um admin ----------
    if (acao === 'correcao' && req.method === 'GET') {
      const raw = await redis(['HGET', K.atrib, limpa(req.query.id, 20)]);
      if (!raw) return res.status(404).json({ erro: 'Prova não encontrada.' });
      const a = JSON.parse(raw);
      if (a.usuario !== eu.usuario && !eu.admin) return res.status(403).json({ erro: 'Essa prova é de outra pessoa.' });
      if (a.status !== 'respondida') return res.status(409).json({ erro: 'Essa prova ainda não foi respondida.' });
      if (a.usuario === eu.usuario && !a.liberada && !eu.admin) return res.status(409).json({ erro: 'O resultado ainda não foi enviado pelo administrador.', aguardando: true });
      if (a.usuario === eu.usuario && a.liberada && !a.vistaEm) { a.vistaEm = new Date().toISOString(); await redis(['HSET', K.atrib, a.id, JSON.stringify(a)]); }

      const p = prova(a.provaId);
      if (!p) return res.status(404).json({ erro: 'Essa prova não existe mais.' });
      return res.status(200).json({ id: a.id, titulo: p.titulo, nome: a.nome, acertos: a.acertos, total: a.total, respondidaEm: a.respondidaEm,
        questoes: p.questoes.map((q, i) => Object.assign({}, q, { marcada: a.respostas[i] })) });
    }

    return res.status(400).json({ erro: 'Ação inválida.' });
  } catch (e) {
    return res.status(500).json({ erro: 'Não foi possível concluir: ' + e.message });
  }
};
