// Links exclusivos do Tutorial PDV para clientes.
// POST ?acao=gerar  (equipe logada) -> cria um código aleatório e devolve o link /t/<código>
// GET  ?acao=valida&t=<código>      -> diz se o link existe (e marca quando o cliente abriu pela primeira vez)
const crypto = require('crypto');
const { redis, equipeLogada } = require('./_equipe.js');
const K = 'tut:links';

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const acao = String((req.query && req.query.acao) || '');
  try {
    if (acao === 'gerar' && req.method === 'POST') {
      const eu = await equipeLogada(req);
      if (!eu) return res.status(401).json({ erro: 'Entre no guia com seu login para gerar links.' });
      const cod = crypto.randomBytes(7).toString('base64url');
      await redis(['HSET', K, cod, JSON.stringify({ por: eu.nome || eu.usuario, em: new Date().toISOString() })]);
      const host = req.headers['x-forwarded-host'] || req.headers.host;
      const proto = req.headers['x-forwarded-proto'] || 'https';
      return res.status(200).json({ ok: true, url: proto + '://' + host + '/t/' + cod });
    }
    if (acao === 'valida' && req.method === 'GET') {
      const cod = String((req.query && req.query.t) || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 20);
      if (!cod) return res.status(200).json({ ok: false });
      const raw = await redis(['HGET', K, cod]);
      if (!raw) return res.status(200).json({ ok: false });
      try { const d = JSON.parse(raw); if (!d.abertoEm) { d.abertoEm = new Date().toISOString(); await redis(['HSET', K, cod, JSON.stringify(d)]); } } catch (e) {}
      return res.status(200).json({ ok: true });
    }
    return res.status(400).json({ erro: 'Ação inválida.' });
  } catch (e) {
    return res.status(500).json({ erro: 'Não foi possível concluir agora.' });
  }
};
