// Banco de provas do guia (sistema antigo). Só o servidor conhece as respostas certas.
module.exports = [
 {
  "id": "geral",
  "titulo": "Sistema antigo — Geral",
  "questoes": [
   {
    "tema": "Senha Financeira",
    "pergunta": "Em qual momento o sistema pede para o lojista criar a Senha Financeira pela primeira vez?",
    "opcoes": [
     "No primeiro login no painel",
     "Ao abrir o PDV pela primeira vez",
     "Ao cadastrar o primeiro bairro de frete",
     "Ao ativar o cashback",
     "Ao pagar a primeira fatura"
    ],
    "certa": 2,
    "explicacao": "A Senha Financeira é pedida para ser criada no primeiro dado sensível, por exemplo o primeiro bairro de frete."
   },
   {
    "tema": "Senha Financeira",
    "pergunta": "O lojista reclama que o sistema pede a Senha Financeira de novo a cada relatório que ele abre. O que você responde?",
    "opcoes": [
     "É um erro: peça a senha dele para testar",
     "É o comportamento normal: a senha é pedida em cada relatório aberto",
     "Ele deve desativar a Senha Financeira em Configurações",
     "Isso só acontece no navegador; no Desktop não pede",
     "Ele precisa limpar o cache para o sistema lembrar a senha"
    ],
    "certa": 1,
    "explicacao": "É normal: a Senha Financeira é pedida em cada relatório, mesmo navegando pelo menu. O atendente nunca pede essa senha ao cliente."
   },
   {
    "tema": "Acesso",
    "pergunta": "O lojista faz login e o sistema volta para a tela inicial. O que conferir primeiro?",
    "opcoes": [
     "Se a fatura está paga",
     "Data, hora, fuso e ajuste automático do aparelho, e se há VPN ativa no computador",
     "Se o e-mail está em letras maiúsculas",
     "Se o cardápio está aberto",
     "Reinstalar o WhatsMenu Desktop"
    ],
    "certa": 1,
    "explicacao": "Login que volta para a tela inicial costuma ser data/hora/fuso do aparelho errados ou VPN ativa."
   },
   {
    "tema": "Aplicativos",
    "pergunta": "O lojista trocou de celular, é um iPhone, e quer o WhatsMenu Mobile. Qual a resposta correta?",
    "opcoes": [
     "Baixar na App Store",
     "Baixar pelo APK oficial",
     "O WhatsMenu Mobile é só para Android; iPhone não tem a mesma solução",
     "Instalar o WhatsMenu Desktop no iPhone",
     "Usar o link do banner do painel"
    ],
    "certa": 2,
    "explicacao": "O WhatsMenu Mobile é só Android, instalado pelo APK oficial (não está na Play Store). iPhone não tem essa solução."
   },
   {
    "tema": "Pedidos",
    "pergunta": "O lojista quer mudar o texto da mensagem que o cliente recebe quando o pedido sai para entrega. Onde ele altera?",
    "opcoes": [
     "Meu Perfil › Estabelecimento",
     "Configurações › Gerais › Textos Padrões",
     "Cardápio › Editar categoria",
     "Integrações › WhatsApp",
     "Não é possível alterar"
    ],
    "certa": 1,
    "explicacao": "As mensagens de status (Recebido, Entregando, Retirar, PDV) ficam em Configurações › Gerais › Textos Padrões."
   },
   {
    "tema": "Frete",
    "pergunta": "Uma cidade pequena tem só 6 bairros. Qual a forma correta de cadastrar o frete por bairro?",
    "opcoes": [
     "Cadastrar um bairro chamado \"Todos\"",
     "Cadastrar só o bairro central",
     "Cadastrar bairro por bairro, cada um com tempo e valor",
     "Deixar o valor vazio para aparecer \"a consultar\"",
     "Usar frete por bairro e por km ao mesmo tempo"
    ],
    "certa": 2,
    "explicacao": "Sempre bairro por bairro, nunca \"todos\", mesmo em cidade pequena."
   },
   {
    "tema": "Frete",
    "pergunta": "Pode usar frete por bairro e por quilômetro ao mesmo tempo?",
    "opcoes": [
     "Sim, o sistema escolhe o mais barato",
     "Sim, desde que as cidades sejam diferentes",
     "Não, não deve usar os dois ao mesmo tempo",
     "Sim, se ativar o Modo Catálogo",
     "Só no plano pago"
    ],
    "certa": 2,
    "explicacao": "Não usar por bairro e por quilômetro ao mesmo tempo."
   },
   {
    "tema": "Taxas",
    "pergunta": "Como configurar os 10% do garçom para entrarem sozinhos em toda comanda?",
    "opcoes": [
     "Cardápio › produto Garçom com preço 10",
     "Meu Perfil › Taxas: Porcentagem 10%, marcar Mesas e \"cobrar automaticamente\"",
     "Configurações › Mesas › Taxa do garçom",
     "Cupom de 10% negativo",
     "Desconto progressivo de 10%"
    ],
    "certa": 1,
    "explicacao": "Em Meu Perfil › Taxas: nome Garçom, Porcentagem 10%, marcar Mesas e cobrar automaticamente. No fechamento da comanda dá para remover."
   },
   {
    "tema": "Pagamento",
    "pergunta": "O lojista quer trocar a conta ASAAS por outra. Como funciona?",
    "opcoes": [
     "Ele troca sozinho em Meu Perfil › Pagamento",
     "Basta criar a nova conta por cima da antiga",
     "O suporte técnico precisa desvincular a conta atual antes de ele cadastrar a nova",
     "Não é possível trocar nunca",
     "Ele cancela a conta direto no site do ASAAS e o painel atualiza"
    ],
    "certa": 2,
    "explicacao": "O lojista não consegue desvincular pelo painel: é ação interna do suporte técnico."
   },
   {
    "tema": "Complementos",
    "pergunta": "Dois produtos usam complementos vinculados. O lojista pausa o \"Morango\" em um deles. O que acontece?",
    "opcoes": [
     "Pausa só naquele produto",
     "Pausa em todos os produtos vinculados",
     "O sistema pergunta em qual pausar",
     "O morango é excluído",
     "Nada, complemento vinculado não pode ser pausado"
    ],
    "certa": 1,
    "explicacao": "Complementos vinculados ficam ligados: alteração ou pausa em um vale para todos."
   },
   {
    "tema": "Cardápio",
    "pergunta": "Quantos produtos podem ser marcados como Destaque (estrela) no topo do cardápio?",
    "opcoes": [
     "3",
     "5",
     "10",
     "20",
     "Ilimitados"
    ],
    "certa": 2,
    "explicacao": "Produtos em Destaque: máximo de 10."
   },
   {
    "tema": "Estoque",
    "pergunta": "Produto com estoque 10 e estoque mínimo 5. O que acontece quando chega a 5?",
    "opcoes": [
     "O produto é pausado",
     "Fica destacado em amarelo no Cardápio e aparece no alerta de estoque",
     "O sistema envia e-mail ao fornecedor",
     "O preço sobe",
     "Nada, o mínimo só serve para relatório"
    ],
    "certa": 1,
    "explicacao": "Ao atingir o mínimo, fica amarelo no Cardápio e aparece no Alerta de Estoque."
   },
   {
    "tema": "Estoque",
    "pergunta": "Com \"Exibir status de esgotado em produtos e complementos pausados\" DESLIGADO, o que acontece com um produto pausado?",
    "opcoes": [
     "Aparece como esgotado",
     "Some do cardápio",
     "Continua à venda",
     "Aparece com preço zero",
     "Vai para os destaques"
    ],
    "certa": 1,
    "explicacao": "Desligado = o produto some. Ligado = aparece como indisponível/esgotado."
   },
   {
    "tema": "Cupons",
    "pergunta": "Como o cupom do tipo Primeira Compra sabe que a pessoa já pediu antes?",
    "opcoes": [
     "Pelo CPF",
     "Pelo e-mail",
     "Pelo WhatsApp",
     "Pelo endereço",
     "Pelo IP do celular"
    ],
    "certa": 2,
    "explicacao": "O sistema identifica pelo WhatsApp se a pessoa já fez pedido."
   },
   {
    "tema": "Encomendas",
    "pergunta": "Em Encomendas, o que significa \"Disponibilizar a partir de 0 dias\"?",
    "opcoes": [
     "Encomendas desativadas",
     "O cliente pode encomendar para o mesmo dia",
     "Só para o dia seguinte",
     "Sem limite de antecedência",
     "O lojista aprova manualmente"
    ],
    "certa": 1,
    "explicacao": "0 = pode encomendar para hoje. 2 = só com 2 dias de antecedência."
   },
   {
    "tema": "Caixa",
    "pergunta": "O lojista não consegue alterar \"Ativar gerenciamento de caixa\" em Configurações › Gerais. Qual a causa mais provável?",
    "opcoes": [
     "Falta a Senha Financeira",
     "Há caixa aberto; é preciso fechar no PDV antes",
     "O plano não permite",
     "O cardápio está fechado",
     "Precisa reinstalar o Desktop"
    ],
    "certa": 1,
    "explicacao": "Com caixa aberto não dá para alterar: fechar o caixa no PDV antes."
   },
   {
    "tema": "Garçom",
    "pergunta": "Um garçom consegue lançar pedidos, mas não consegue cancelar. O que conferir?",
    "opcoes": [
     "Se a impressora está ligada",
     "Se a permissão dele é Gerente, porque só gerente cancela",
     "Se o cardápio está em Modo Catálogo",
     "Se ele tem Senha Financeira",
     "Se a mesa está pausada"
    ],
    "certa": 1,
    "explicacao": "Em Configurações › Mesas › Garçons: permissão Gerente (só gerente cancela), Permitir pedidos e restrição de categorias."
   },
   {
    "tema": "PDV",
    "pergunta": "O cardápio online está fechado pelo horário de funcionamento. O lojista consegue lançar pedido no PDV?",
    "opcoes": [
     "Não, o PDV também fecha",
     "Sim, o horário vale para o consumidor, não para o lançamento manual",
     "Só com a Senha Financeira",
     "Só pedidos de mesa",
     "Só se ativar o Modo Catálogo"
    ],
    "certa": 1,
    "explicacao": "O PDV lança pedido mesmo com o cardápio fechado."
   },
   {
    "tema": "Pizza",
    "pergunta": "Pizza grande meio Calabresa (R$ 50) e meio Frango (R$ 55), com \"Atribuir valor da mais cara\" ligado e sem borda. Quanto cobra?",
    "opcoes": [
     "R$ 52,50",
     "R$ 105,00",
     "R$ 55,00",
     "R$ 50,00",
     "R$ 27,50"
    ],
    "certa": 2,
    "explicacao": "Com \"valor da mais cara\" ligado, cobra o sabor mais caro: R$ 55."
   },
   {
    "tema": "Pizza",
    "pergunta": "Com \"Permitir complementos para cada sabor\" e \"Dividir complemento por cada sabor\" ligados, um Bacon extra de R$ 6,00 numa pizza de 2 sabores sai por quanto naquela metade?",
    "opcoes": [
     "R$ 6,00",
     "R$ 12,00",
     "R$ 3,00",
     "R$ 0,00",
     "R$ 1,50"
    ],
    "certa": 2,
    "explicacao": "O preço do adicional é dividido pelo número de sabores: R$ 6,00 vira R$ 3,00. Desligar essa opção não muda o layout da comanda, só o valor."
   }
  ]
 },
 {
  "id": "dificil1",
  "titulo": "Sistema antigo — Nível difícil 1",
  "questoes": [
   {
    "tema": "Horário",
    "pergunta": "Amanhã é feriado e a loja não vai abrir. Qual a forma correta de fechar o cardápio só nesse dia?",
    "opcoes": [
     "Apagar os horários do dia e cadastrar de novo depois",
     "Pausar todas as categorias",
     "Em Meu Perfil › Horário, marcar \"Fechar?\" no Fechamento fora do horário programado e escolher a data de reabertura",
     "Ativar o Modo Catálogo",
     "Mudar o fuso horário"
    ],
    "certa": 2,
    "explicacao": "O Fechamento fora do horário programado fecha a loja e reabre sozinho na data escolhida."
   },
   {
    "tema": "Horário",
    "pergunta": "A loja abre 11h–15h e 18h–23h. Como cadastrar?",
    "opcoes": [
     "Um horário único 11h–23h",
     "Dois períodos separados no mesmo dia",
     "Usar a Disponibilidade de cada produto",
     "Cadastrar 11h–15h e pausar à tarde manualmente",
     "Não é possível ter dois turnos"
    ],
    "certa": 1,
    "explicacao": "Dois turnos no mesmo dia são cadastrados como períodos separados."
   },
   {
    "tema": "Estabelecimento",
    "pergunta": "Pedido mínimo para entrega de R$ 30 e taxa de entrega de R$ 5. O cliente monta R$ 27 em produtos. O que acontece?",
    "opcoes": [
     "Finaliza, porque com a taxa dá R$ 32",
     "Não atinge o mínimo, porque o mínimo não conta a taxa de entrega",
     "Finaliza com desconto automático",
     "O sistema cobra R$ 3 a mais",
     "Depende do frete ser por bairro ou km"
    ],
    "certa": 1,
    "explicacao": "O pedido mínimo é calculado sem a taxa de entrega."
   },
   {
    "tema": "Estabelecimento",
    "pergunta": "Quem consegue ver o telefone de contato cadastrado em Meu Perfil › Estabelecimento?",
    "opcoes": [
     "Qualquer visitante do cardápio",
     "Só clientes com pedido em andamento",
     "Só o suporte",
     "Só quem tem a Senha Financeira",
     "Ninguém, é só interno"
    ],
    "certa": 1,
    "explicacao": "O telefone de contato fica visível só para clientes com pedido em andamento."
   },
   {
    "tema": "Taxas",
    "pergunta": "Uma taxa está ativa, mas sem \"cobrar automaticamente\". Como ela se comporta no fechamento da comanda?",
    "opcoes": [
     "Não aparece",
     "Entra sozinha e não pode ser retirada",
     "Aparece para o operador selecionar se quiser cobrar",
     "É cobrada só no delivery",
     "Vira desconto"
    ],
    "certa": 2,
    "explicacao": "Taxa ativa sem cobrança automática aparece para selecionar no fechamento. Taxa desativada não aparece."
   },
   {
    "tema": "Promoção",
    "pergunta": "O lojista ativou a promoção só para Delivery/Agendamento. O que acontece na Mesa?",
    "opcoes": [
     "A promoção vale também na mesa",
     "A mesa continua com o preço normal, porque as promoções são separadas",
     "O produto some da mesa",
     "A mesa fica com preço zero",
     "O sistema bloqueia a mesa"
    ],
    "certa": 1,
    "explicacao": "Promoção de Delivery/Agendamento e de Mesa são ativadas separadamente."
   },
   {
    "tema": "Disponibilidade",
    "pergunta": "O refrigerante 2 L não deve ser vendido na mesa, só no delivery. Como fazer?",
    "opcoes": [
     "Pausar o produto",
     "Desmarcar Mesa na Disponibilidade do produto",
     "Colocar preço de mesa zero",
     "Restringir o cardápio do garçom",
     "Excluir e recadastrar"
    ],
    "certa": 1,
    "explicacao": "Na Disponibilidade, desmarcar Mesa faz o item não aparecer para mesas."
   },
   {
    "tema": "Pizza",
    "pergunta": "O que define quantos sabores o cliente pode escolher numa pizza?",
    "opcoes": [
     "A categoria Padrão",
     "O tamanho cadastrado (de 1 a 4 sabores)",
     "A borda",
     "As Opções de Pizzas em Configurações",
     "O preço do sabor"
    ],
    "certa": 1,
    "explicacao": "Cada tamanho define a quantidade de sabores, de 1 a 4."
   },
   {
    "tema": "PDV",
    "pergunta": "Qual a diferença entre Entrada e Saída no caixa do PDV?",
    "opcoes": [
     "Entrada é pedido de delivery; Saída é pedido de mesa",
     "Entrada é dinheiro que entra fora de pedido (ex.: troco colocado na gaveta); Saída é retirada, sangria ou pagamento a fornecedor",
     "Entrada é cartão; Saída é dinheiro",
     "Entrada abre o caixa; Saída fecha",
     "Não há diferença"
    ],
    "certa": 1,
    "explicacao": "Entrada: dinheiro que entrou fora de pedido. Saída: retirada/sangria ou pagamento de fornecedor."
   },
   {
    "tema": "PDV",
    "pergunta": "O operador do caixa esqueceu a senha dele. Quem resolve e como?",
    "opcoes": [
     "O suporte pede a senha antiga e reseta",
     "Quem tem acesso ao painel: Configurações › Caixas › Editar ao lado do operador › nova senha › Salvar, com a Senha Financeira",
     "O operador clica em Esqueci minha senha no PDV",
     "Não tem como; criar outro operador é obrigatório",
     "Pelo WhatsMenu Mobile"
    ],
    "certa": 1,
    "explicacao": "A senha do operador é redefinida em Configurações › Caixas › Editar, e o sistema pede a Senha Financeira do lojista."
   },
   {
    "tema": "Encomendas",
    "pergunta": "Em Encomendas, para que serve \"Registrar pedidos no caixa\"?",
    "opcoes": [
     "Escolher se a encomenda entra no caixa no dia em que foi pedida ou no dia da entrega",
     "Imprimir a encomenda no caixa",
     "Cobrar taxa de encomenda",
     "Liberar o fiado",
     "Bloquear o PDV"
    ],
    "certa": 0,
    "explicacao": "Define se a encomenda é registrada no caixa no dia do pedido ou no dia da entrega."
   },
   {
    "tema": "Encomendas",
    "pergunta": "O máximo de agendamentos por dia é 20 e chegou a 20. O que acontece?",
    "opcoes": [
     "O sistema aceita e avisa o lojista",
     "Bloqueia novas encomendas para aquele dia, até o dia seguinte",
     "Aumenta o limite sozinho",
     "Cancela a última",
     "Transfere para mesa"
    ],
    "certa": 1,
    "explicacao": "Ao atingir o máximo por dia, bloqueia novos agendamentos até o outro dia."
   },
   {
    "tema": "Relatórios",
    "pergunta": "O relatório de Entregadores veio zerado, mas houve entregas. Qual a causa mais comum?",
    "opcoes": [
     "A Senha Financeira expirou",
     "Os pedidos não tinham entregador atribuído na tela Pedidos",
     "O frete era por km",
     "O caixa estava fechado",
     "O entregador não tem CPF"
    ],
    "certa": 1,
    "explicacao": "O relatório depende de informar o entregador responsável em cada pedido."
   },
   {
    "tema": "Suporte",
    "pergunta": "O cardápio do cliente mostra \"Página não encontrada\". O que verificar antes de tudo?",
    "opcoes": [
     "O frete",
     "O horário de funcionamento",
     "Se há bloqueio financeiro",
     "O Modo Catálogo",
     "A impressora"
    ],
    "certa": 2,
    "explicacao": "Verifique o bloqueio financeiro antes de qualquer coisa e não faça liberação emergencial sem bloqueio confirmado."
   },
   {
    "tema": "Integrações",
    "pergunta": "O lojista integrou a Keeta e quer motoboy terceirizado por ela. Qual a resposta correta?",
    "opcoes": [
     "A Keeta oferece motoboy pela integração",
     "Keeta e 99Food só recebem pedidos; motoboy terceirizado é só via iFood",
     "Basta ativar em Entregadores",
     "É preciso o plano Enterprise",
     "Usar o Trackfy"
    ],
    "certa": 1,
    "explicacao": "Keeta e 99Food só recebem pedidos; o motoboy terceirizado é só via iFood."
   }
  ]
 },
 {
  "id": "dificil2",
  "titulo": "Sistema antigo — Nível difícil 2",
  "questoes": [
   {
    "tema": "Taxas",
    "pergunta": "Uma taxa está ativa, mas sem \"cobrar automaticamente\". Como ela se comporta no fechamento da comanda?",
    "opcoes": [
     "Não aparece",
     "Entra sozinha e não pode ser retirada",
     "Aparece para o operador selecionar se quiser cobrar",
     "É cobrada só no delivery",
     "Vira desconto"
    ],
    "certa": 2,
    "explicacao": "Taxa ativa sem cobrança automática aparece para selecionar no fechamento. Taxa desativada não aparece."
   },
   {
    "tema": "Pizza",
    "pergunta": "O que define quantos sabores o cliente pode escolher numa pizza?",
    "opcoes": [
     "A categoria Padrão",
     "O tamanho cadastrado (de 1 a 4 sabores)",
     "A borda",
     "As Opções de Pizzas em Configurações",
     "O preço do sabor"
    ],
    "certa": 1,
    "explicacao": "Cada tamanho define a quantidade de sabores, de 1 a 4."
   },
   {
    "tema": "PDV",
    "pergunta": "O operador do caixa esqueceu a senha dele. Quem resolve e como?",
    "opcoes": [
     "O suporte pede a senha antiga e reseta",
     "Quem tem acesso ao painel: Configurações › Caixas › Editar ao lado do operador › nova senha › Salvar, com a Senha Financeira",
     "O operador clica em Esqueci minha senha no PDV",
     "Não tem como; criar outro operador é obrigatório",
     "Pelo WhatsMenu Mobile"
    ],
    "certa": 1,
    "explicacao": "A senha do operador é redefinida em Configurações › Caixas › Editar, e o sistema pede a Senha Financeira do lojista."
   },
   {
    "tema": "Relatórios",
    "pergunta": "O relatório de Entregadores veio zerado, mas houve entregas. Qual a causa mais comum?",
    "opcoes": [
     "A Senha Financeira expirou",
     "Os pedidos não tinham entregador atribuído na tela Pedidos",
     "O frete era por km",
     "O caixa estava fechado",
     "O entregador não tem CPF"
    ],
    "certa": 1,
    "explicacao": "O relatório depende de informar o entregador responsável em cada pedido."
   },
   {
    "tema": "Suporte",
    "pergunta": "O cardápio do cliente mostra \"Página não encontrada\". O que verificar antes de tudo?",
    "opcoes": [
     "O frete",
     "O horário de funcionamento",
     "Se há bloqueio financeiro",
     "O Modo Catálogo",
     "A impressora"
    ],
    "certa": 2,
    "explicacao": "Verifique o bloqueio financeiro antes de qualquer coisa e não faça liberação emergencial sem bloqueio confirmado."
   },
   {
    "tema": "Cardápio",
    "pergunta": "O lojista quer montar o cardápio pela IA Cardápio mandando o link do iFood dele. O que orientar?",
    "opcoes": [
     "Colar o link, a IA importa tudo",
     "A IA não aceita links: mandar texto e imagens (até 8 MB); depois de criar, atualizar a página e revisar",
     "Mandar o link por e-mail ao suporte",
     "Só funciona com PDF",
     "Precisa do plano pago"
    ],
    "certa": 1,
    "explicacao": "A IA Cardápio aceita texto e imagens de até 8 MB, não links. Depois de criar, atualizar a página e revisar o Cardápio."
   },
   {
    "tema": "Complementos",
    "pergunta": "No açaí, o cliente não quer nenhuma fruta, mas o grupo Frutas é obrigatório. Qual a melhor configuração?",
    "opcoes": [
     "Deixar o grupo opcional",
     "Incluir a opção \"Sem fruta\" dentro do grupo obrigatório",
     "Mínimo 0 e máximo 0",
     "Pausar as frutas",
     "Remover o grupo"
    ],
    "certa": 1,
    "explicacao": "A opção \"Sem fruta\" dentro do obrigatório registra que o cliente não quer e mantém a escolha na nota."
   },
   {
    "tema": "Complementos",
    "pergunta": "O que acontece no cardápio se o cliente não escolher um complemento obrigatório?",
    "opcoes": [
     "O pedido vai sem o complemento",
     "O sistema escolhe o primeiro item",
     "Ele não consegue adicionar o produto ao carrinho",
     "O complemento vira opcional",
     "Aparece só um aviso, mas deixa seguir"
    ],
    "certa": 2,
    "explicacao": "Sem escolher o obrigatório, o produto não entra no carrinho."
   },
   {
    "tema": "Estoque",
    "pergunta": "O lojista quer controlar estoque só dos refrigerantes. É possível?",
    "opcoes": [
     "Não, o controle vale para todo o cardápio",
     "Sim: liga o Controle de Estoque e, nos demais produtos, deixa \"Sempre disponível\"",
     "Só por categoria inteira",
     "Só com o PDV Novo",
     "Só com o Desktop"
    ],
    "certa": 1,
    "explicacao": "Dá para controlar alguns produtos e deixar o resto como \"Sempre disponível\"."
   },
   {
    "tema": "Frete",
    "pergunta": "A loja passou a entregar numa cidade vizinha. Como cadastrar no frete por bairro?",
    "opcoes": [
     "Não é possível, só a cidade do endereço",
     "Trocar o nome no campo cidade e cadastrar os bairros dela",
     "Usar frete por km só para essa cidade",
     "Abrir outra loja",
     "Cadastrar um bairro com o nome da cidade"
    ],
    "certa": 1,
    "explicacao": "Troca-se a cidade no campo e cadastram-se os bairros dela; não há limite de bairros nem de cidades."
   },
   {
    "tema": "Configurações",
    "pergunta": "O lojista quer que os clientes vejam o cardápio da mesa, mas peçam só pelo garçom. Qual a configuração?",
    "opcoes": [
     "Pausar todos os produtos",
     "Ativar o Modo Catálogo na mesa",
     "Desativar as mesas",
     "Tirar os preços de mesa",
     "Restringir o cardápio do garçom"
    ],
    "certa": 1,
    "explicacao": "O Modo Catálogo na mesa deixa o cliente só visualizar, sem finalizar a compra."
   },
   {
    "tema": "Configurações",
    "pergunta": "Em Opções de Layout, \"Foto e descrição no topo\" está DESLIGADO. Como o produto aparece para o cliente?",
    "opcoes": [
     "Sem foto",
     "Descrição primeiro e a foto no fim",
     "Foto primeiro",
     "Só o nome",
     "Igual ao ligado"
    ],
    "certa": 1,
    "explicacao": "Ligado = foto primeiro. Desligado = descrição primeiro e foto no fim."
   },
   {
    "tema": "Encomendas",
    "pergunta": "Encomendas com \"Agrupar a cada 30 minutos\". Que horários o cliente vê?",
    "opcoes": [
     "Qualquer minuto",
     "De 30 em 30: 12:00, 12:30, 13:00…",
     "Só 1 horário por dia",
     "De hora em hora",
     "30 horários por dia"
    ],
    "certa": 1,
    "explicacao": "O agrupamento define o intervalo dos horários oferecidos."
   },
   {
    "tema": "Garçom",
    "pergunta": "O lojista quer um garçom que só lance bebidas. Onde configura?",
    "opcoes": [
     "Cardápio › Disponibilidade",
     "Configurações › Mesas › Garçons › Restringir cardápio, escolhendo só a categoria de bebidas",
     "Taxas",
     "Permissão Gerente",
     "Modo Catálogo"
    ],
    "certa": 1,
    "explicacao": "Restringir cardápio escolhe as categorias que aquele garçom pode lançar."
   },
   {
    "tema": "Relatórios",
    "pergunta": "O lojista quer saber quanto cada garçom vendeu no mês. Onde ver?",
    "opcoes": [
     "Relatórios › Pedidos Mensais › aba Mesa, que lista os garçons",
     "Relatórios › Entregadores",
     "Fechamento de Caixa",
     "Indicadores › Top entregadores",
     "Não existe"
    ],
    "certa": 0,
    "explicacao": "Em Pedidos Mensais, a aba Mesa lista quanto cada garçom vendeu e quantos pedidos fez."
   },
   {
    "tema": "Relatórios",
    "pergunta": "O CMV mostra \"Cobertura de custos\" baixa. O que significa?",
    "opcoes": [
     "Muitos produtos estão sem custo cadastrado, e sem custo o CMV não é calculado",
     "O lucro está baixo",
     "Faltam vendas no período",
     "O estoque está baixo",
     "A Senha Financeira expirou"
    ],
    "certa": 0,
    "explicacao": "Cobertura = % de produtos com custo. Sem o custo cadastrado no produto, o CMV não é calculado."
   },
   {
    "tema": "Relatórios",
    "pergunta": "O lojista quer chamar de volta quem não pede há mais de um mês. Onde acha a lista?",
    "opcoes": [
     "Cupons",
     "Relatórios › Clientes, segmento Inativos 30d (dá para exportar CSV)",
     "Indicadores › Caixa",
     "Pedidos › Agendamentos",
     "Entregadores"
    ],
    "certa": 1,
    "explicacao": "O relatório de Clientes tem segmentos Inativos 15/30/60 dias, TOP 10 e Exportar CSV."
   },
   {
    "tema": "Cupons",
    "pergunta": "Ticket médio da loja de R$ 90. Qual valor mínimo de cupom a boa prática sugere?",
    "opcoes": [
     "R$ 0",
     "R$ 50",
     "Um pouco acima do ticket, como R$ 95",
     "R$ 200",
     "Igual ao desconto"
    ],
    "certa": 2,
    "explicacao": "Usar um mínimo um pouco acima do ticket médio ajuda a aumentar o valor do pedido."
   },
   {
    "tema": "Suporte",
    "pergunta": "O sistema está com instabilidade geral confirmada e o lojista está em pico de pedidos. O que orientar?",
    "opcoes": [
     "Trocar todas as configurações para testar",
     "Reinstalar o Desktop",
     "Avisar que o time está verificando e pedir para não alterar configurações",
     "Mandar desligar a loja",
     "Mudar o frete para km"
    ],
    "certa": 2,
    "explicacao": "Em instabilidade geral, avisar que o time está verificando e orientar a não alterar configurações."
   },
   {
    "tema": "Suporte",
    "pergunta": "O lojista pede para marcar um consumidor como \"cliente problema\" e bloquear os pedidos dele. Qual a resposta correta?",
    "opcoes": [
     "Existe a etiqueta em Clientes",
     "Bloquear pelo telefone em Configurações",
     "Não existe etiqueta nem rejeição automática no painel; bloqueio por IP é avaliação interna e não deve ser prometido",
     "Excluir o cliente resolve",
     "Desativar o delivery"
    ],
    "certa": 2,
    "explicacao": "Não há etiqueta de cliente problema; bloqueio por IP é ação interna e não deve ser prometido."
   },
   {
    "tema": "Cardápio",
    "pergunta": "O lojista não acha o botão para excluir um produto. Onde fica?",
    "opcoes": [
     "Clicando com o botão direito no produto",
     "Dentro de Editar produto, no final da edição: Excluir e confirmar",
     "Pausando por 24 horas",
     "Em Configurações › Gerais",
     "Só o suporte consegue excluir"
    ],
    "certa": 1,
    "explicacao": "Excluir produto: Cardápio › produto › Editar › Excluir (no final) › confirmar."
   },
   {
    "tema": "Cardápio",
    "pergunta": "Como mudar a ordem das categorias que aparecem para o cliente?",
    "opcoes": [
     "Renomeando com números na frente",
     "Reordenar Cardápio: segurar 1 segundo e arrastar",
     "Mudando a data de criação",
     "Pela Disponibilidade",
     "Não é possível"
    ],
    "certa": 1,
    "explicacao": "Em Reordenar Cardápio, segure 1 s e arraste; a ordem reflete na loja."
   },
   {
    "tema": "Configurações",
    "pergunta": "A loja não emite nota e o cliente reclama que o cardápio pergunta CPF no fim do pedido. Como resolver?",
    "opcoes": [
     "Desativar o pagamento online",
     "Configurações › Gerais › Opções de Layout › Ocultar opção de CPF/CNPJ na nota",
     "Excluir o campo no Meu Perfil",
     "Ativar o Modo Catálogo",
     "Não é possível tirar"
    ],
    "certa": 1,
    "explicacao": "Ocultar CPF/CNPJ na nota faz o cardápio não perguntar o CPF ao finalizar."
   },
   {
    "tema": "PDV",
    "pergunta": "O hambúrguer só aparece no cardápio à noite, mas um cliente ligou ao meio-dia pedindo um. Como o caixa lança pelo PDV?",
    "opcoes": [
     "Não dá, o produto está indisponível",
     "Liga \"Ignorar disponibilidade de horário do produto e da categoria no PDV\" em Configurações › Gerais",
     "Muda o horário da loja",
     "Cadastra um produto novo",
     "Usa o fiado"
    ],
    "certa": 1,
    "explicacao": "Essa opção deixa vender no PDV produtos fora do horário do cardápio."
   },
   {
    "tema": "Relatórios",
    "pergunta": "O lojista quer ver só os pedidos que vieram do iFood na semana passada, em planilha. Qual o caminho?",
    "opcoes": [
     "Indicadores",
     "Relatórios › Pedidos Diários: Semana passada, filtrar origem iFood e Exportar para planilha",
     "Fechamento de Caixa",
     "Relatório de Clientes",
     "Integrações › iFood › Histórico"
    ],
    "certa": 1,
    "explicacao": "Pedidos Diários tem presets de período, filtro de origem (Whatsmenu/iFood/Keeta/99Food) e Exportar para planilha."
   },
   {
    "tema": "Relatórios",
    "pergunta": "O dono quer comparar quanto cada operador de caixa movimentou num dia. Onde ver?",
    "opcoes": [
     "Relatórios › Fechamento de Caixa, modo Diário: resumo por operador",
     "Pedidos Mensais",
     "Entregadores",
     "Mais Vendidos",
     "CMV"
    ],
    "certa": 0,
    "explicacao": "Fechamento de Caixa traz o resumo por operador (entradas, pedidos por tipo, cancelados, saídas)."
   },
   {
    "tema": "Domínio",
    "pergunta": "O lojista configurou o domínio próprio no Registro.br e diz que ainda não abriu. O que explicar?",
    "opcoes": [
     "Domínio próprio não funciona",
     "A propagação leva de 2 a 15 minutos; conferir se usou os DNS do Registro.br e editou a zona com o link do cardápio",
     "Precisa esperar 30 dias",
     "Tem que cancelar o link do WhatsMenu",
     "Só funciona com www"
    ],
    "certa": 1,
    "explicacao": "No Registro.br: DNS do próprio Registro.br, Editar zona com o link do cardápio. Propaga em 2 a 15 minutos."
   },
   {
    "tema": "Acesso",
    "pergunta": "Aparece \"Application Error\" no navegador. Qual o primeiro passo?",
    "opcoes": [
     "Reinstalar o Windows",
     "Limpar o cache, fechar o navegador, abrir de novo e testar",
     "Trocar a senha",
     "Pedir acesso remoto na hora",
     "Desativar a Senha Financeira"
    ],
    "certa": 1,
    "explicacao": "No navegador: limpar cache, fechar e abrir de novo. No Desktop/Mobile: reiniciar o aparelho."
   },
   {
    "tema": "Suporte",
    "pergunta": "Um cliente antigo volta e aparece uma fatura antiga em aberto. Qual a conduta?",
    "opcoes": [
     "Mandar pagar a fatura antiga na hora",
     "Investigar a reativação antes de mandar pagar",
     "Excluir a fatura",
     "Criar uma loja nova",
     "Dar desconto sem consultar"
    ],
    "certa": 1,
    "explicacao": "Para cliente antigo com fatura antiga, investigar a reativação antes de orientar o pagamento."
   },
   {
    "tema": "Suporte",
    "pergunta": "O lojista pede para cancelar a assinatura da WhatsMenu. Qual a postura correta?",
    "opcoes": [
     "Cancelar na hora pelo painel",
     "Registrar a solicitação, seguir o fluxo interno, não prometer nada e nunca induzir o cancelamento",
     "Dizer que não é possível cancelar",
     "Oferecer reembolso imediato",
     "Desativar a loja sem avisar"
    ],
    "certa": 1,
    "explicacao": "Registrar e seguir o fluxo interno vigente, sem prometer nem induzir o cancelamento."
   }
  ]
 },
 {
  "id": "rafael",
  "titulo": "Prova Rafael",
  "questoes": [
   {
    "tema": "Acesso",
    "pergunta": "O lojista digita o e-mail e a senha corretos, clica em Entrar, a tela até carrega, mas logo volta para a página de login, como se ele não tivesse entrado. Isso acontece toda vez. O que você deve pedir para ele conferir primeiro?",
    "opcoes": [
     "Data, hora e fuso do aparelho no automático, e se há VPN ativa",
     "Se o e-mail foi digitado com letras maiúsculas e sem espaços",
     "Se a última fatura da mensalidade já foi paga pelo lojista",
     "Se o cardápio está aberto no horário de funcionamento da loja",
     "Se o WhatsMenu Desktop está instalado na versão mais recente"
    ],
    "certa": 0,
    "explicacao": "Login que volta para a tela inicial costuma ser data/hora/fuso errados no aparelho ou uma VPN ativa no computador."
   },
   {
    "tema": "Pagamento",
    "pergunta": "O lojista já usa a conta ASAAS para receber Pix online, mas abriu um CNPJ novo e quer trocar para outra conta ASAAS. Ele procurou no painel e não achou como fazer. Como funciona essa troca?",
    "opcoes": [
     "O suporte técnico desvincula a conta atual e ele cadastra a nova",
     "Ele troca sozinho em Meu Perfil › Pagamento, sem ajuda do suporte",
     "Basta criar a conta nova por cima, que o sistema substitui a antiga",
     "Ele cancela a conta no site do ASAAS e o painel se atualiza sozinho",
     "Não é possível trocar; a loja fica para sempre com a primeira conta"
    ],
    "certa": 0,
    "explicacao": "O lojista não consegue desvincular pelo painel: a conta atual precisa ser desvinculada pelo suporte técnico (ação interna) antes de cadastrar a nova."
   },
   {
    "tema": "Complementos",
    "pergunta": "O lojista tem Açaí 300 ml e Açaí 500 ml usando os mesmos complementos de frutas, cadastrados como vinculados. Acabou o morango e ele pausou o Morango só no Açaí 300 ml. O que acontece no Açaí 500 ml?",
    "opcoes": [
     "O Morango também fica pausado, porque complemento vinculado vale para todos",
     "O Morango continua à venda, porque a pausa vale só no produto editado",
     "O sistema pergunta em quais produtos o Morango deve ficar pausado",
     "O Morango é excluído dos dois produtos e precisa ser cadastrado de novo",
     "Nada acontece, porque complemento vinculado não pode ser pausado"
    ],
    "certa": 0,
    "explicacao": "Complementos vinculados ficam ligados: qualquer alteração ou pausa em um vale para todos os produtos vinculados."
   },
   {
    "tema": "Cardápio",
    "pergunta": "O lojista quer destacar os produtos mais vendidos marcando a estrela, para eles aparecerem numa área de destaque no topo do cardápio. Ele quer marcar 15 produtos. O que você explica?",
    "opcoes": [
     "O limite é de 10 produtos em destaque",
     "O limite é de 3 produtos em destaque",
     "O limite é de 5 produtos em destaque",
     "O limite é de 20 produtos em destaque",
     "Não há limite de produtos em destaque"
    ],
    "certa": 0,
    "explicacao": "Produtos em Destaque: máximo de 10, com título e descrição da área configuráveis."
   },
   {
    "tema": "Estoque",
    "pergunta": "Com o controle de estoque ligado, o lojista cadastrou a Coca-Cola lata com Estoque 10 e Estoque mínimo 5. Depois de 5 vendas, o estoque chegou a 5 unidades. O que o sistema faz nesse momento?",
    "opcoes": [
     "Destaca o item em amarelo e mostra no alerta de estoque",
     "Pausa o produto automaticamente até o lojista repor",
     "Envia um e-mail ao lojista pedindo a reposição imediata",
     "Aumenta o preço do produto até chegar o novo estoque",
     "Não faz nada; o mínimo só aparece no relatório mensal"
    ],
    "certa": 0,
    "explicacao": "Ao chegar no estoque mínimo, o item fica destacado em amarelo no Cardápio e aparece no Alerta de Estoque, no topo da tela."
   },
   {
    "tema": "Estoque",
    "pergunta": "Em Configurações › Gerais, a opção \"Exibir status de esgotado em produtos e complementos pausados\" está DESLIGADA. O lojista pausou a Batata Frita porque acabou. Como o cliente vê esse produto no cardápio?",
    "opcoes": [
     "O produto some do cardápio e o cliente não o vê",
     "O produto aparece com a etiqueta de esgotado",
     "O produto aparece normal, mas não deixa pedir",
     "O produto aparece com o preço zerado no cardápio",
     "O produto aparece na área de destaques do topo"
    ],
    "certa": 0,
    "explicacao": "Desligado = o produto pausado some do cardápio. Ligado = ele aparece como indisponível/esgotado."
   },
   {
    "tema": "Caixa",
    "pergunta": "O lojista quer parar de usar o gerenciamento de caixa. Foi em Configurações › Gerais para desligar \"Ativar gerenciamento de caixa\", mas o sistema não deixa alterar. Qual é a causa mais provável?",
    "opcoes": [
     "Há um caixa aberto, que precisa ser fechado no PDV antes",
     "Falta digitar a Senha Financeira antes de salvar a alteração",
     "O plano contratado não permite desligar o gerenciamento",
     "O cardápio está fechado pelo horário de funcionamento",
     "O WhatsMenu Desktop precisa ser reinstalado no computador"
    ],
    "certa": 0,
    "explicacao": "Com caixa aberto não dá para alterar: é preciso fechar o caixa no PDV antes."
   },
   {
    "tema": "Garçom",
    "pergunta": "Um garçom consegue lançar pedidos normalmente pelo link das mesas, mas quando o cliente desiste de um item ele não consegue cancelar. O lojista pergunta o motivo. O que você confere no cadastro dele?",
    "opcoes": [
     "Se a permissão é Gerente, porque só o gerente cancela",
     "Se a impressora da cozinha está ligada e configurada",
     "Se o cardápio da mesa está em Modo Catálogo ativado",
     "Se ele tem uma Senha Financeira própria cadastrada",
     "Se a mesa em que ele está foi pausada pelo lojista"
    ],
    "certa": 0,
    "explicacao": "Em Configurações › Mesas › Garçons: só a permissão Gerente cancela pedidos. Conferir também Permitir pedidos e restrição de categorias."
   },
   {
    "tema": "PDV",
    "pergunta": "São 23h30, o cardápio online já fechou pelo horário de funcionamento, e um cliente conhecido liga pedindo uma pizza. O lojista pergunta se consegue lançar o pedido pelo PDV. Qual a resposta certa?",
    "opcoes": [
     "Sim, o horário vale para o cliente, não para o lançamento no PDV",
     "Não, o PDV também fecha junto com o horário do cardápio online",
     "Só consegue se digitar a Senha Financeira para liberar o PDV",
     "Só consegue se lançar o pedido como mesa, nunca como balcão",
     "Só consegue se ativar o Modo Catálogo antes de lançar o pedido"
    ],
    "certa": 0,
    "explicacao": "O PDV lança pedido mesmo com o cardápio fechado: o horário de funcionamento vale para o consumidor."
   },
   {
    "tema": "Pizza",
    "pergunta": "O cliente pediu uma pizza grande meio Calabresa (R$ 50,00) e meio Frango com Catupiry (R$ 55,00), sem borda e sem adicionais. Em Opções de Pizzas, \"Atribuir valor da mais cara\" está LIGADO. Quanto o sistema cobra?",
    "opcoes": [
     "R$ 55,00",
     "R$ 52,50",
     "R$ 105,00",
     "R$ 50,00",
     "R$ 27,50"
    ],
    "certa": 0,
    "explicacao": "Com \"Atribuir valor da mais cara\" ligado, cobra o sabor mais caro: R$ 55,00."
   }
  ]
 },
 {
  "id": "henrique",
  "titulo": "Prova Henrique",
  "questoes": [
   {
    "tema": "Senha Financeira",
    "pergunta": "Um lojista novo está configurando a loja pela primeira vez. Ele ainda não criou a Senha Financeira e o sistema não pediu nada até agora. Em qual momento o sistema vai pedir para ele criar essa senha?",
    "opcoes": [
     "Ao cadastrar o primeiro bairro de frete",
     "No primeiro login no painel do lojista",
     "Ao abrir o PDV pela primeira vez na loja",
     "Ao ativar o programa de cashback da loja",
     "Ao pagar a primeira fatura da mensalidade"
    ],
    "certa": 0,
    "explicacao": "A Senha Financeira é pedida no primeiro dado sensível, por exemplo o cadastro do primeiro bairro de frete."
   },
   {
    "tema": "Senha Financeira",
    "pergunta": "O lojista abriu o relatório Financeiro e digitou a Senha Financeira. Depois foi para o relatório Mais Vendidos e o sistema pediu a senha de novo. Ele acha que é um erro. O que você responde?",
    "opcoes": [
     "É normal: a senha é pedida em cada relatório aberto",
     "É erro: peça a senha dele para testar no seu acesso",
     "Ele deve desativar a senha em Configurações › Gerais",
     "É do navegador: no WhatsMenu Desktop a senha não é pedida",
     "Ele precisa limpar o cache para o sistema guardar a senha"
    ],
    "certa": 0,
    "explicacao": "É o comportamento normal: a Senha Financeira é pedida em cada relatório. O atendente nunca pede essa senha ao cliente."
   },
   {
    "tema": "Aplicativos",
    "pergunta": "O lojista usava o WhatsMenu Mobile num celular Android. Ele comprou um iPhone e pede o link para instalar o aplicativo nele. Qual a resposta correta para esse caso?",
    "opcoes": [
     "O WhatsMenu Mobile é só Android; o iPhone não tem a mesma solução",
     "Ele baixa o WhatsMenu Mobile normalmente na App Store do iPhone",
     "Ele instala pelo mesmo APK oficial que usava no celular Android",
     "Ele instala o WhatsMenu Desktop no iPhone e usa do mesmo jeito",
     "Ele usa o botão Baixar aplicativo do banner no topo do painel"
    ],
    "certa": 0,
    "explicacao": "O WhatsMenu Mobile é só para Android, instalado pelo APK oficial (não está na Play Store). iPhone não tem essa solução."
   },
   {
    "tema": "Pedidos",
    "pergunta": "Quando o lojista clica em Entregando, o cliente recebe uma mensagem automática dizendo que o pedido saiu para entrega. O lojista quer trocar esse texto por um do jeito da loja. Onde ele altera?",
    "opcoes": [
     "Configurações › Gerais › Textos Padrões",
     "Meu Perfil › Estabelecimento › Descrição",
     "Cardápio › Editar categoria › Disponibilidade",
     "Integrações › WhatsApp › Mensagens do robô",
     "Não é possível alterar, o texto é fixo do sistema"
    ],
    "certa": 0,
    "explicacao": "As mensagens de status (Recebido, Entregando, Retirar, PDV) ficam em Configurações › Gerais › Textos Padrões."
   },
   {
    "tema": "Frete",
    "pergunta": "A loja fica numa cidade pequena, com só 6 bairros, e o lojista cobra o mesmo valor de entrega para todos. Ele pergunta se pode cadastrar um bairro só chamado \"Todos\" para facilitar. Qual a orientação correta?",
    "opcoes": [
     "Cadastrar bairro por bairro, cada um com tempo e valor",
     "Cadastrar um bairro \"Todos\" com o valor único da entrega",
     "Cadastrar só o bairro do centro e deixar os outros vazios",
     "Deixar o valor vazio para o cliente ver \"a consultar\"",
     "Ativar o frete por km junto com o frete por bairro"
    ],
    "certa": 0,
    "explicacao": "Sempre bairro por bairro, nunca \"Todos\", mesmo em cidade pequena e com valor igual."
   },
   {
    "tema": "Frete",
    "pergunta": "O lojista cadastrou frete por bairro para a cidade dele e quer usar também frete por quilômetro para atender uma área rural. Ele pergunta se pode deixar os dois tipos de frete ativos ao mesmo tempo. O que você responde?",
    "opcoes": [
     "Não deve usar os dois tipos de frete ao mesmo tempo",
     "Pode, e o sistema escolhe sempre o frete mais barato",
     "Pode, desde que as cidades cadastradas sejam diferentes",
     "Pode, mas só se ativar antes o Modo Catálogo na loja",
     "Pode, mas só no plano pago com integração do ASAAS"
    ],
    "certa": 0,
    "explicacao": "Não usar frete por bairro e por quilômetro ao mesmo tempo."
   },
   {
    "tema": "Taxas",
    "pergunta": "O restaurante cobra 10% de serviço do garçom e quer que essa taxa entre sozinha em toda comanda de mesa, sem o operador lembrar de adicionar. Como configurar?",
    "opcoes": [
     "Meu Perfil › Taxas: 10%, marcar Mesas e cobrar automaticamente",
     "Cardápio: criar um produto Garçom com preço de R$ 10,00",
     "Configurações › Mesas: ligar a opção taxa do garçom de 10%",
     "Cupons: criar um cupom de 10% negativo para todas as mesas",
     "Desconto Progressivo: criar um desconto de 10% para mesas"
    ],
    "certa": 0,
    "explicacao": "Em Meu Perfil › Taxas: nome Garçom, Porcentagem 10%, marcar Mesas e \"cobrar automaticamente\". No fechamento da comanda dá para remover."
   },
   {
    "tema": "Cupons",
    "pergunta": "O lojista criou um cupom do tipo Primeira Compra. Um cliente que já pediu antes tentou usar o cupom de novo e o sistema não deixou. Como o sistema identifica que a pessoa já tinha feito pedido?",
    "opcoes": [
     "Pelo número de WhatsApp do cliente",
     "Pelo CPF informado no pedido",
     "Pelo e-mail cadastrado no cardápio",
     "Pelo endereço de entrega salvo",
     "Pelo IP do celular do cliente"
    ],
    "certa": 0,
    "explicacao": "O cupom de Primeira Compra identifica pelo WhatsApp se a pessoa já fez pedido na loja."
   },
   {
    "tema": "Encomendas",
    "pergunta": "Em Configurações › Agendamentos, o lojista colocou \"Disponibilizar a partir de 0 dias\". Um cliente quer encomendar um bolo para hoje à noite. O que esse 0 significa?",
    "opcoes": [
     "O cliente pode encomendar para o mesmo dia",
     "As encomendas estão desativadas na loja",
     "O cliente só pode encomendar para amanhã",
     "Não há limite máximo de antecedência",
     "Cada encomenda precisa de aprovação manual"
    ],
    "certa": 0,
    "explicacao": "0 = pode encomendar para o mesmo dia. Com 2, só com 2 dias de antecedência."
   },
   {
    "tema": "Pizza",
    "pergunta": "Em Opções de Pizzas estão LIGADOS \"Permitir complementos para cada sabor\" e \"Dividir complemento por cada sabor\". O cliente pede uma pizza de 2 sabores e coloca Bacon extra (R$ 6,00) só numa das metades. Quanto o Bacon custa nessa metade?",
    "opcoes": [
     "R$ 3,00",
     "R$ 6,00",
     "R$ 12,00",
     "R$ 1,50",
     "R$ 0,00"
    ],
    "certa": 0,
    "explicacao": "O preço do adicional é dividido pelo número de sabores: R$ 6,00 vira R$ 3,00 naquela metade."
   }
  ]
 },
 {
  "id": "kewin",
  "titulo": "Prova Kewin",
  "questoes": [
   {
    "tema": "Horário",
    "pergunta": "Amanhã é feriado e a loja não vai abrir, mas nos outros dias o horário continua o mesmo. O lojista quer que o cardápio fique fechado só amanhã e volte a abrir sozinho depois. Qual a forma correta?",
    "opcoes": [
     "Marcar \"Fechar?\" no fechamento fora do horário e escolher a data de reabertura",
     "Apagar os horários de amanhã e cadastrar tudo de novo no dia seguinte",
     "Pausar todas as categorias do cardápio e despausar depois do feriado",
     "Ativar o Modo Catálogo no delivery e desativar depois do feriado",
     "Trocar o fuso horário da loja só durante o dia do feriado"
    ],
    "certa": 0,
    "explicacao": "Em Meu Perfil › Horário de funcionamento, o fechamento fora do horário programado fecha a loja e reabre sozinho na data escolhida."
   },
   {
    "tema": "Horário",
    "pergunta": "O restaurante funciona no almoço, das 11h às 15h, fecha à tarde e reabre no jantar, das 18h às 23h. O lojista quer que o cardápio fique fechado entre 15h e 18h. Como cadastrar o horário?",
    "opcoes": [
     "Cadastrar dois períodos separados no mesmo dia",
     "Cadastrar um único horário das 11h às 23h",
     "Usar a Disponibilidade de cada produto do cardápio",
     "Cadastrar 11h–23h e pausar a loja à tarde manualmente",
     "Não é possível ter dois turnos no mesmo dia"
    ],
    "certa": 0,
    "explicacao": "Dois turnos no mesmo dia são cadastrados como períodos separados."
   },
   {
    "tema": "Estabelecimento",
    "pergunta": "A loja tem pedido mínimo para entrega de R$ 30,00 e o bairro do cliente tem taxa de entrega de R$ 5,00. O cliente colocou R$ 27,00 em produtos no carrinho. O que acontece quando ele tenta finalizar?",
    "opcoes": [
     "Não atinge o mínimo, porque o mínimo não conta a taxa de entrega",
     "Finaliza normal, porque com a taxa o total passa de R$ 30,00",
     "Finaliza com um desconto automático da diferença para o mínimo",
     "Finaliza e o sistema cobra mais R$ 3,00 para completar o mínimo",
     "Depende de o frete da loja ser por bairro ou por quilômetro"
    ],
    "certa": 0,
    "explicacao": "O pedido mínimo é calculado sem a taxa de entrega."
   },
   {
    "tema": "Estabelecimento",
    "pergunta": "O lojista cadastrou o WhatsApp da loja no campo Telefone de contato, em Meu Perfil › Estabelecimento. Ele tem medo de receber muitas mensagens de curiosos. Quem consegue ver esse telefone?",
    "opcoes": [
     "Só os clientes que têm um pedido em andamento",
     "Qualquer pessoa que abrir o cardápio da loja",
     "Só o suporte e os atendentes do WhatsMenu",
     "Só quem tem a Senha Financeira da loja",
     "Ninguém, porque é um dado só para uso interno"
    ],
    "certa": 0,
    "explicacao": "O telefone de contato só fica visível para clientes com pedido em andamento."
   },
   {
    "tema": "Promoção",
    "pergunta": "O X-Burger custa R$ 40,00. O lojista ativou a promoção de R$ 32,00 só para Delivery/Agendamento e deixou a parte da Mesa desligada. Por quanto o X-Burger sai para quem pede na mesa?",
    "opcoes": [
     "Pelo preço normal, porque a promoção da mesa é separada",
     "Por R$ 32,00, porque a promoção vale para todos os canais",
     "O produto deixa de aparecer para os pedidos de mesa",
     "Pelo preço de R$ 0,00 até a promoção ser ajustada",
     "O sistema bloqueia os pedidos de mesa desse produto"
    ],
    "certa": 0,
    "explicacao": "Promoção de Delivery/Agendamento e de Mesa são ativadas separadamente; a mesa segue com o preço normal."
   },
   {
    "tema": "Disponibilidade",
    "pergunta": "O lojista vende Coca-Cola 2 L no delivery, mas não quer que ela apareça para os clientes que pedem pela mesa, só a lata. Ele não quer pausar o produto. Como fazer?",
    "opcoes": [
     "Desmarcar Mesa na Disponibilidade do produto",
     "Pausar o produto só durante o horário das mesas",
     "Colocar o preço de mesa do produto como zero",
     "Restringir o cardápio de todos os garçons da loja",
     "Excluir o produto e cadastrar de novo só no delivery"
    ],
    "certa": 0,
    "explicacao": "Na Disponibilidade do produto, desmarcar Mesa faz o item não aparecer para mesas."
   },
   {
    "tema": "PDV",
    "pergunta": "No caixa do PDV existem os botões Entrada e Saída. O operador colocou R$ 50,00 de troco na gaveta e depois pagou R$ 80,00 ao fornecedor de gás com dinheiro do caixa. Como lançar cada um?",
    "opcoes": [
     "Troco como Entrada e pagamento do fornecedor como Saída",
     "Troco como Saída e pagamento do fornecedor como Entrada",
     "Os dois como Entrada, porque o caixa ainda está aberto",
     "Os dois como Saída, porque nenhum deles é um pedido",
     "Nenhum dos dois, porque só pedidos entram no caixa"
    ],
    "certa": 0,
    "explicacao": "Entrada: dinheiro que entra fora de pedido (ex.: troco na gaveta). Saída: retirada, sangria ou pagamento a fornecedor."
   },
   {
    "tema": "Encomendas",
    "pergunta": "Em Configurações › Agendamentos existe a opção \"Registrar pedidos no caixa\". O cliente encomendou na segunda um bolo para entregar no sábado. O que essa opção define?",
    "opcoes": [
     "Se a encomenda entra no caixa no dia do pedido ou no dia da entrega",
     "Se a encomenda é impressa no caixa assim que o cliente faz o pedido",
     "Se a encomenda cobra uma taxa extra no caixa no dia da entrega",
     "Se a encomenda pode ser paga no fiado quando o cliente retirar",
     "Se o PDV fica bloqueado até o dia da entrega da encomenda"
    ],
    "certa": 0,
    "explicacao": "Define se a encomenda é registrada no caixa no dia em que foi pedida ou no dia da entrega."
   },
   {
    "tema": "Encomendas",
    "pergunta": "O lojista configurou o máximo de 20 agendamentos por dia, porque a cozinha não dá conta de mais. Hoje já entraram 20 encomendas para sexta-feira. O que acontece quando o 21º cliente tenta agendar para sexta?",
    "opcoes": [
     "A sexta fica bloqueada para novas encomendas",
     "O sistema aceita e só avisa o lojista do excesso",
     "O limite aumenta sozinho para 30 encomendas",
     "O sistema cancela a encomenda mais antiga do dia",
     "A encomenda é transferida para uma mesa da loja"
    ],
    "certa": 0,
    "explicacao": "Ao atingir o máximo por dia, o sistema bloqueia novas encomendas para aquele dia."
   },
   {
    "tema": "Integrações",
    "pergunta": "O lojista integrou a Keeta ao WhatsMenu e agora quer chamar um motoboy terceirizado pela própria integração da Keeta, como faz no iFood. Qual é a resposta correta?",
    "opcoes": [
     "A integração só recebe pedidos; motoboy terceirizado é só via iFood",
     "A integração da Keeta já oferece motoboy terceirizado pelo painel",
     "Basta ativar a opção Keeta no cadastro de Entregadores da loja",
     "É preciso contratar o plano Enterprise para liberar o motoboy",
     "Ele chama o motoboy pelo mapa de entregas do Trackfy na loja"
    ],
    "certa": 0,
    "explicacao": "Keeta e 99Food só recebem pedidos; o motoboy terceirizado é só via iFood."
   }
  ]
 },
 {
  "id": "denis",
  "titulo": "Prova Denis",
  "questoes": [
   {
    "tema": "Taxas",
    "pergunta": "O lojista criou uma taxa de Couvert Artístico, deixou ativa, mas NÃO marcou \"cobrar automaticamente\". Como essa taxa aparece na hora de fechar a comanda da mesa?",
    "opcoes": [
     "Aparece para o operador escolher se quer cobrar",
     "Não aparece, porque não é cobrada automaticamente",
     "Entra sozinha e não pode ser retirada da comanda",
     "Aparece só nos pedidos de delivery e de encomenda",
     "Entra como desconto no total da comanda da mesa"
    ],
    "certa": 0,
    "explicacao": "Taxa ativa sem cobrança automática aparece para selecionar no fechamento. Taxa desativada não aparece."
   },
   {
    "tema": "Pizza",
    "pergunta": "A pizzaria tem os tamanhos Broto, Média e Grande. O lojista quer que a Broto aceite só 1 sabor e a Grande aceite até 3. O que define quantos sabores o cliente pode escolher?",
    "opcoes": [
     "O cadastro de cada tamanho, de 1 a 4 sabores",
     "As Opções de Pizzas em Configurações › Gerais",
     "A borda escolhida pelo cliente na hora do pedido",
     "O tipo de categoria Padrão em vez de categoria Pizza",
     "O preço de cada sabor cadastrado no cardápio"
    ],
    "certa": 0,
    "explicacao": "Cada tamanho cadastrado na categoria Pizza define a quantidade de sabores, de 1 a 4."
   },
   {
    "tema": "PDV",
    "pergunta": "O operador de caixa esqueceu a senha que usa para abrir o caixa no PDV e está parado no Login Caixa. O lojista pede ajuda ao suporte. Quem resolve e como?",
    "opcoes": [
     "O lojista, em Configurações › Caixas › Editar, com a Senha Financeira",
     "O suporte, pedindo a senha antiga do operador para trocar por outra",
     "O operador, clicando em Esqueci minha senha na tela do PDV",
     "Ninguém: é obrigatório apagar e criar outro operador do zero",
     "O operador, pelo WhatsMenu Mobile, na aba de configurações"
    ],
    "certa": 0,
    "explicacao": "Quem tem acesso ao painel redefine em Configurações › Caixas › Editar ao lado do operador › nova senha › Salvar, com a Senha Financeira."
   },
   {
    "tema": "Relatórios",
    "pergunta": "O lojista abriu Relatórios › Entregadores para pagar os motoboys da semana, mas o relatório veio zerado, mesmo com várias entregas feitas. Qual é a causa mais comum?",
    "opcoes": [
     "Os pedidos não tinham entregador marcado na tela Pedidos",
     "A Senha Financeira expirou e precisa ser criada de novo",
     "O frete da loja está configurado por quilômetro",
     "O caixa estava fechado durante as entregas da semana",
     "Os entregadores não têm CPF preenchido no cadastro"
    ],
    "certa": 0,
    "explicacao": "O relatório depende de informar o entregador responsável em cada pedido, na tela Pedidos."
   },
   {
    "tema": "Suporte",
    "pergunta": "Um lojista chama dizendo que, ao abrir o link do cardápio, aparece \"Página não encontrada\" para ele e para os clientes. O que você verifica antes de qualquer outra coisa?",
    "opcoes": [
     "Se existe bloqueio financeiro na conta da loja",
     "Se o frete por bairro está com os bairros certos",
     "Se o horário de funcionamento está configurado",
     "Se o Modo Catálogo está ligado no delivery",
     "Se a impressora da loja está ligada e testada"
    ],
    "certa": 0,
    "explicacao": "Verifique o bloqueio financeiro antes de qualquer coisa e não faça liberação emergencial sem bloqueio confirmado."
   },
   {
    "tema": "Estoque",
    "pergunta": "O lojista quer controlar o estoque só das bebidas, contando as latas. Os lanches são feitos na hora e ele não quer controlar quantidade deles. Isso é possível?",
    "opcoes": [
     "Sim: liga o controle e deixa os lanches em \"Sempre disponível\"",
     "Não: ao ligar, o controle vale para o cardápio inteiro",
     "Só por categoria inteira, nunca produto por produto",
     "Só usando o PDV Novo, o sistema antigo não permite",
     "Só com o WhatsMenu Desktop instalado no computador"
    ],
    "certa": 0,
    "explicacao": "Dá para ligar o Controle de Estoque e deixar os produtos que não serão controlados como \"Sempre disponível\"."
   },
   {
    "tema": "Encomendas",
    "pergunta": "Em Configurações › Agendamentos, o lojista colocou \"Agrupar a cada 30 minutos\". O cliente vai escolher o horário para retirar o bolo. Que horários ele vê?",
    "opcoes": [
     "De 30 em 30 minutos: 12:00, 12:30, 13:00…",
     "Qualquer minuto, escolhido livremente pelo cliente",
     "Só um horário fixo por dia, definido pelo lojista",
     "De hora em hora, porque 30 é o tempo de preparo",
     "Trinta horários diferentes espalhados pelo dia"
    ],
    "certa": 0,
    "explicacao": "O agrupamento define o intervalo entre os horários oferecidos ao cliente."
   },
   {
    "tema": "Garçom",
    "pergunta": "O restaurante tem um garçom que trabalha só no bar e deve lançar apenas bebidas, sem ver os pratos. O lojista quer que ele só enxergue a categoria de bebidas. Onde configura?",
    "opcoes": [
     "Configurações › Mesas › Garçons › Restringir cardápio",
     "Cardápio › Disponibilidade das categorias de pratos",
     "Meu Perfil › Taxas › taxa específica do bar",
     "Permissão Gerente no cadastro desse garçom",
     "Configurações › Gerais › Modo Catálogo na mesa"
    ],
    "certa": 0,
    "explicacao": "Restringir cardápio escolhe as categorias que aquele garçom pode lançar."
   },
   {
    "tema": "Relatórios",
    "pergunta": "O dono do restaurante quer saber quanto cada garçom vendeu no mês passado e quantos pedidos cada um fez, para pagar a comissão. Em qual relatório ele encontra isso?",
    "opcoes": [
     "Relatórios › Pedidos Mensais, na aba Mesa",
     "Relatórios › Entregadores, filtrando o mês",
     "Relatórios › Fechamento de Caixa mensal",
     "Indicadores › Top entregadores do período",
     "Relatórios › Mais Vendidos, ordenado por valor"
    ],
    "certa": 0,
    "explicacao": "Em Pedidos Mensais, a aba Mesa lista quanto cada garçom vendeu e quantos pedidos fez."
   },
   {
    "tema": "Cardápio",
    "pergunta": "O lojista quer que a categoria Bebidas apareça antes da categoria Sobremesas no cardápio, porque hoje ela está no final. Como ele muda a ordem das categorias?",
    "opcoes": [
     "Reordenar Cardápio: segurar 1 segundo e arrastar",
     "Renomear as categorias com números na frente",
     "Excluir a categoria e criar de novo no topo",
     "Mudar a Disponibilidade de cada categoria",
     "Não é possível, a ordem é pela data de criação"
    ],
    "certa": 0,
    "explicacao": "Em Reordenar Cardápio, segure 1 segundo e arraste; a ordem reflete na loja."
   }
  ]
 }
];
