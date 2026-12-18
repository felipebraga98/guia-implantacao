// Assuntos usados para separar os cards (aba Cards do guia) e para a IA achar cards por assunto.
// A mesma lista existe em novidades.html (filtro "Assunto"). Se mudar aqui, mude lá também.
const ASSUNTOS = [
  { nome: 'Garçom', ic: '🧑‍🍳', rx: /gar[cç]o|garcon|app do gar/i },
  { nome: 'Mesas e comandas', ic: '🍽️', rx: /\bmesas?\b|comanda|pr[eé][ -]?conta|sal[aã]o/i },
  { nome: 'Caixa', ic: '💵', rx: /\bcaixas?\b|sangria|suprimento|operador/i },
  { nome: 'Fiado', ic: '📒', rx: /fiad/i },
  { nome: 'Cardápio', ic: '📋', rx: /card[aá]pio|produto|complement|categoria|sabor|pizza|borda|adiciona(is|l)|granel/i },
  { nome: 'Pagamento', ic: '💳', rx: /pagamento|\bpix\b|cart[aã]o|d[eé]bito|bandeira|asaas|stripe|troco|picpay/i },
  { nome: 'Impressão', ic: '🖨️', rx: /impress|imprim/i },
  { nome: 'NFC-e / Fiscal', ic: '🧾', rx: /nfc|nf-?e\b|nota fiscal|fiscal|sefaz|grove|\bxml\b/i },
  { nome: 'Delivery e frete', ic: '🛵', rx: /delivery|entrega|frete|motoboy|entregador|bairro|\bcep\b/i },
  { nome: 'Cupom e cashback', ic: '🎟️', rx: /cupo|cashback|desconto|promo|happy ?hour/i },
  { nome: 'Integrações', ic: '🔗', rx: /ifood|keeta|99 ?food|integra/i },
  { nome: 'Relatórios', ic: '📊', rx: /relat[oó]rio|indicador|analytics|\bcmv\b|mais vendidos/i },
  { nome: 'Estoque', ic: '📦', rx: /estoque|esgotad/i },
  { nome: 'Encomendas', ic: '📅', rx: /encomenda|agendamento|agendad/i },
  { nome: 'Desktop e acesso', ic: '🖥️', rx: /desktop|tela branca|\blogin\b|senha|acesso|cache/i },
];
const semAcento = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function assuntosDe(texto) { return ASSUNTOS.filter((a) => a.rx.test(texto)).map((a) => a.nome); }
module.exports = { ASSUNTOS, assuntosDe, semAcento };
