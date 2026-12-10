// API das listas "Clientes PDV Novo" e "Clientes finalizados".
// Guarda os clientes num banco Upstash Redis conectado ao projeto no Vercel.
// Variáveis de ambiente (o Vercel cria sozinho ao conectar o Upstash):
//   KV_REST_API_URL e KV_REST_API_TOKEN  (ou UPSTASH_REDIS_REST_URL e UPSTASH_REDIS_REST_TOKEN)
// Opcional: SENHA_EQUIPE -> se existir, a página pede essa senha para ver e salvar.

// Cada lista fica numa chave separada do banco. A página escolhe com ?lista=...
const LISTAS = { pdvnovo: 'pdvnovo:clientes', finalizados: 'finalizados:clientes', atentos: 'atentos:clientes' };
// Opções de marcação dos "Clientes atentos" (ex.: "Versão robô"), criadas pela própria equipe
const OPCOES = 'atentos:opcoes';
const CORES = ['verde', 'azul', 'amarelo', 'vermelho', 'roxo', 'cinza'];
// Aba "Integrações": cada categoria (ex.: Entrega Express) tem a sua lista de clientes. Só administradores criam/apagam categorias.
const CATS = 'integ:categorias';
const CATS_INICIAIS = [{ id: 'entrega-express', nome: 'Entrega Express' }, { id: 'v5-ia-atendimento', nome: 'v5 - IA Atendimento' }];
const chaveCat = (id) => 'integ:clientes:' + id;
async function lerCategorias() {
  if ((await redis(['SET', 'integ:semeado', '1', 'NX'])) === 'OK') {
    for (const [i, c] of CATS_INICIAIS.entries()) await redis(['HSETNX', CATS, c.id, JSON.stringify(Object.assign({ ordem: i, criadoEm: new Date().toISOString() }, c))]);
  }
  const arr = (await redis(['HGETALL', CATS])) || [];
  const out = [];
  for (let i = 0; i < arr.length; i += 2) { try { out.push(JSON.parse(arr[i + 1])); } catch (e) {} }
  return out.sort((a, b) => (a.ordem || 0) - (b.ordem || 0) || String(a.criadoEm).localeCompare(String(b.criadoEm)));
}
async function lerLista(chave) {
  const arr = (await redis(['HGETALL', chave])) || [];
  const lista = [];
  for (let i = 0; i < arr.length; i += 2) { try { lista.push(JSON.parse(arr[i + 1])); } catch (e) {} }
  return lista.sort((a, b) => String(b.criadoEm).localeCompare(String(a.criadoEm)));
}
const { equipeLogada } = require('./_equipe');
async function lerOpcoes() {
  const arr = (await redis(['HGETALL', OPCOES])) || [];
  const out = [];
  for (let i = 0; i < arr.length; i += 2) { try { out.push(JSON.parse(arr[i + 1])); } catch (e) {} }
  return out.sort((a, b) => String(a.nome).localeCompare(String(b.nome), 'pt-BR'));
}

function cfg() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return { url, token };
}

async function redis(cmd) { return require('./_equipe').redis(cmd); }

function marcadores(v) { return Array.isArray(v) ? [...new Set(v.map((x) => limpa(x, 30)).filter(Boolean))].slice(0, 20) : []; }
function limpa(v, max) { return String(v == null ? '' : v).trim().slice(0, max); }

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const { url, token } = cfg();
  if (!url || !token) {
    return res.status(500).json({ erro: 'Banco de dados não conectado. No Vercel, conecte o Upstash Redis ao projeto e faça um novo deploy.' });
  }
  const senha = process.env.SENHA_EQUIPE;
  if (senha && req.headers['x-senha'] !== senha) {
    return res.status(401).json({ erro: 'Senha da equipe incorreta.', precisaSenha: true });
  }

  const nomeLista = String((req.query && req.query.lista) || 'pdvnovo');
  const acao = String((req.query && req.query.acao) || '');
  const corpo = () => (req.body && typeof req.body === 'object') ? req.body : (() => { try { return JSON.parse(req.body || '{}'); } catch (e) { return {}; } })();

  try {
    // ===== Integrações: categorias e listas de cada categoria =====
    if (nomeLista === 'integ' && acao === 'aba-oculta' && req.method === 'POST') {
      const eu = await equipeLogada(req);
      if (!eu || !eu.admin) return res.status(403).json({ erro: 'Só administradores podem excluir abas.' });
      const b = corpo(); const id = limpa(b.id, 20);
      if (!['pdvnovo', 'atentos'].includes(id)) return res.status(400).json({ erro: 'Aba desconhecida.' });
      await redis([b.oculta === false ? 'SREM' : 'SADD', 'clientes:abas-ocultas', id]);
      return res.status(200).json({ ocultas: (await redis(['SMEMBERS', 'clientes:abas-ocultas'])) || [] });
    }
    if (nomeLista === 'integ' && acao === 'categoria') {
      const eu = await equipeLogada(req);
      if (!eu || !eu.admin) return res.status(403).json({ erro: 'Só administradores podem criar ou apagar categorias.' });
      const b = corpo();
      const cats = await lerCategorias();
      if (req.method === 'POST') {
        const nome = limpa(b.nome, 40);
        if (nome.length < 2) return res.status(400).json({ erro: 'Escreva o nome da categoria (ex.: Entrega Express).' });
        if (cats.some((c) => c.nome.toLowerCase() === nome.toLowerCase())) return res.status(400).json({ erro: 'Já existe uma categoria com esse nome.' });
        if (cats.length >= 30) return res.status(400).json({ erro: 'Limite de 30 categorias.' });
        const base = nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) || 'cat';
        const id = cats.some((c) => c.id === base) ? base + '-' + Date.now().toString(36).slice(-4) : base;
        const cat = { id, nome, ordem: cats.length, criadoEm: new Date().toISOString(), criadoPor: eu.nome || eu.usuario };
        await redis(['HSET', CATS, id, JSON.stringify(cat)]);
        return res.status(201).json({ categoria: cat, categorias: await lerCategorias() });
      }
      if (req.method === 'PATCH') {
        const id = limpa(b.id, 40), nome = limpa(b.nome, 40);
        const atual = cats.find((c) => c.id === id);
        if (!atual) return res.status(404).json({ erro: 'Categoria não encontrada. Atualize a página.' });
        // "Só admin": a aba (e os clientes dela) só aparece para administradores
        if (typeof b.soAdmin === 'boolean' && !b.nome) {
          await redis(['HSET', CATS, id, JSON.stringify(Object.assign({}, atual, { soAdmin: b.soAdmin, editadoPor: eu.nome || eu.usuario, editadoEm: new Date().toISOString() }))]);
          return res.status(200).json({ categorias: await lerCategorias() });
        }
        if (nome.length < 2) return res.status(400).json({ erro: 'Escreva o novo nome da categoria.' });
        if (cats.some((c) => c.id !== id && c.nome.toLowerCase() === nome.toLowerCase())) return res.status(400).json({ erro: 'Já existe uma categoria com esse nome.' });
        await redis(['HSET', CATS, id, JSON.stringify(Object.assign({}, atual, { nome, editadoPor: eu.nome || eu.usuario, editadoEm: new Date().toISOString() }))]);
        return res.status(200).json({ categorias: await lerCategorias() });
      }
      if (req.method === 'DELETE') {
        const id = limpa(b.id, 40);
        if (!cats.some((c) => c.id === id)) return res.status(404).json({ erro: 'Categoria não encontrada.' });
        const n = Number(await redis(['HLEN', chaveCat(id)])) || 0;
        if (n > 0 && b.confirmar !== true) return res.status(409).json({ erro: 'Essa categoria tem ' + n + ' cliente(s). Confirme para excluir mesmo assim.', clientes: n });
        if (n > 0) {
          // guarda uma cópia antes de excluir (dá para recuperar pelo banco, se precisar)
          const copia = 'integ:lixeira:' + id + ':' + Date.now();
          const arr = (await redis(['HGETALL', chaveCat(id)])) || [];
          if (arr.length) await redis(['HSET', copia, ...arr]);
          await redis(['HSET', copia, '__categoria', JSON.stringify(Object.assign({}, cats.find((c) => c.id === id), { excluidaPor: eu.nome || eu.usuario, excluidaEm: new Date().toISOString() }))]);
          await redis(['DEL', chaveCat(id)]);
        }
        await redis(['HDEL', CATS, id]);
        return res.status(200).json({ categorias: await lerCategorias() });
      }
      return res.status(405).json({ erro: 'Método não permitido.' });
    }
    let CHAVE = LISTAS[nomeLista];
    if (nomeLista === 'integ') {
      let cats = await lerCategorias();
      const euI = await equipeLogada(req);
      if (!(euI && euI.admin)) cats = cats.filter((c) => !c.soAdmin); // abas "só admin" ficam escondidas de quem não é administrador
      if (req.method === 'GET') {
        const clientes = {};
        for (const c of cats) clientes[c.id] = await lerLista(chaveCat(c.id));
        return res.status(200).json({ categorias: cats, clientes, ocultas: (await redis(['SMEMBERS', 'clientes:abas-ocultas'])) || [], protegido: !!senha });
      }
      const cat = limpa(req.query && req.query.cat, 40);
      if (!cats.some((c) => c.id === cat)) return res.status(400).json({ erro: 'Escolha uma categoria. Ela pode ter sido apagada: atualize a página.' });
      CHAVE = chaveCat(cat);
    }
    if (!CHAVE) return res.status(400).json({ erro: 'Lista desconhecida.' });

    if (acao === 'opcao') {
      const b = (req.body && typeof req.body === 'object') ? req.body : (() => { try { return JSON.parse(req.body || '{}'); } catch (e) { return {}; } })();
      if (req.method === 'POST') {
        const nome = limpa(b.nome, 40);
        if (nome.length < 2) return res.status(400).json({ erro: 'Escreva o nome da opção (ex.: Versão robô).' });
        const ops = await lerOpcoes();
        if (ops.some((o) => o.nome.toLowerCase() === nome.toLowerCase())) return res.status(400).json({ erro: 'Já existe uma opção com esse nome.' });
        if (ops.length >= 40) return res.status(400).json({ erro: 'Limite de 40 opções.' });
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        const op = { id, nome, cor: CORES.includes(b.cor) ? b.cor : 'verde', criadoEm: new Date().toISOString() };
        await redis(['HSET', OPCOES, id, JSON.stringify(op)]);
        return res.status(201).json({ opcao: op, opcoes: await lerOpcoes() });
      }
      if (req.method === 'DELETE') {
        await redis(['HDEL', OPCOES, limpa(b.id, 30)]);
        return res.status(200).json({ opcoes: await lerOpcoes() });
      }
      return res.status(405).json({ erro: 'Método não permitido.' });
    }

    if (req.method === 'GET') {
      const arr = (await redis(['HGETALL', CHAVE])) || [];
      const lista = [];
      for (let i = 0; i < arr.length; i += 2) {
        try { lista.push(JSON.parse(arr[i + 1])); } catch (e) {}
      }
      lista.sort((a, b) => String(b.criadoEm).localeCompare(String(a.criadoEm)));
      return res.status(200).json({ clientes: lista, protegido: !!senha, opcoes: nomeLista === 'atentos' ? await lerOpcoes() : undefined });
    }

    const body = (req.body && typeof req.body === 'object') ? req.body : (() => { try { return JSON.parse(req.body || '{}'); } catch (e) { return {}; } })();

    if (req.method === 'POST') {
      const email = limpa(body.email, 200), telefone = limpa(body.telefone, 40);
      if (!email && !telefone) return res.status(400).json({ erro: 'Preencha o e-mail ou o telefone do cliente.' });
      const agora = new Date().toISOString();
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      const item = { id, email, telefone, obs: limpa(body.obs, 4000), por: limpa(body.por, 80), criadoEm: agora, atualizadoEm: agora };
      if (nomeLista === 'atentos') item.marcadores = marcadores(body.marcadores);
      await redis(['HSET', CHAVE, id, JSON.stringify(item)]);
      return res.status(201).json({ cliente: item });
    }

    if (req.method === 'PATCH') {
      const id = limpa(body.id, 40);
      const atual = id && await redis(['HGET', CHAVE, id]);
      if (!atual) return res.status(404).json({ erro: 'Cliente não encontrado. Atualize a página.' });
      const item = JSON.parse(atual);
      if ('obs' in body) item.obs = limpa(body.obs, 4000);
      if ('marcadores' in body) item.marcadores = marcadores(body.marcadores);
      item.atualizadoEm = new Date().toISOString();
      await redis(['HSET', CHAVE, id, JSON.stringify(item)]);
      return res.status(200).json({ cliente: item });
    }

    if (req.method === 'DELETE') {
      const id = limpa(body.id || (req.query && req.query.id), 40);
      if (!id) return res.status(400).json({ erro: 'Cliente não informado.' });
      await redis(['HDEL', CHAVE, id]);
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, PATCH, DELETE');
    return res.status(405).json({ erro: 'Método não permitido.' });
  } catch (e) {
    return res.status(500).json({ erro: 'Não foi possível acessar o banco agora. Tente de novo em instantes.' });
  }
};
