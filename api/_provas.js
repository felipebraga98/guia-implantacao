// Banco de provas da equipe (sistema antigo). As respostas certas ficam só no servidor.
module.exports = [
 {
  "id": "rafael",
  "titulo": "Prova Rafael",
  "questoes": [
   {
    "tema": "Acesso",
    "pergunta": "O lojista digita o e-mail e a senha corretos, clica em Entrar, a tela até carrega, mas logo volta para a página de login, como se ele não tivesse entrado. Isso acontece toda vez. O que você deve pedir para ele conferir primeiro?",
    "opcoes": [
     "Se o WhatsMenu Desktop está instalado na versão mais recente",
     "Data, hora e fuso do aparelho no automático, e se há VPN ativa",
     "Se o cardápio está aberto no horário de funcionamento da loja",
     "Se o e-mail foi digitado com letras maiúsculas e sem espaços",
     "Se a última fatura da mensalidade já foi paga pelo lojista"
    ],
    "certa": 1,
    "explicacao": "Login que volta para a tela inicial costuma ser data/hora/fuso errados no aparelho ou uma VPN ativa no computador."
   },
   {
    "tema": "Pagamento",
    "pergunta": "O lojista já usa a conta ASAAS para receber Pix online, mas abriu um CNPJ novo e quer trocar para outra conta ASAAS. Ele procurou no painel e não achou como fazer. Como funciona essa troca?",
    "opcoes": [
     "Ele cancela a conta no site do ASAAS e o painel se atualiza sozinho",
     "Basta criar a conta nova por cima, que o sistema substitui a antiga",
     "O suporte técnico desvincula a conta atual e ele cadastra a nova",
     "Ele troca sozinho em Meu Perfil › Pagamento, sem ajuda do suporte",
     "Não é possível trocar; a loja fica para sempre com a primeira conta"
    ],
    "certa": 2,
    "explicacao": "O lojista não consegue desvincular pelo painel: a conta atual precisa ser desvinculada pelo suporte técnico (ação interna) antes de cadastrar a nova."
   },
   {
    "tema": "Complementos",
    "pergunta": "O lojista tem Açaí 300 ml e Açaí 500 ml usando os mesmos complementos de frutas, cadastrados como vinculados. Acabou o morango e ele pausou o Morango só no Açaí 300 ml. O que acontece no Açaí 500 ml?",
    "opcoes": [
     "O Morango também fica pausado, porque complemento vinculado vale para todos",
     "O sistema pergunta em quais produtos o Morango deve ficar pausado",
     "O Morango é excluído dos dois produtos e precisa ser cadastrado de novo",
     "O Morango continua à venda, porque a pausa vale só no produto editado",
     "Nada acontece, porque complemento vinculado não pode ser pausado"
    ],
    "certa": 0,
    "explicacao": "Complementos vinculados ficam ligados: qualquer alteração ou pausa em um vale para todos os produtos vinculados."
   },
   {
    "tema": "Cardápio",
    "pergunta": "O lojista quer destacar os produtos mais vendidos marcando a estrela, para eles aparecerem numa área de destaque no topo do cardápio. Ele quer marcar 15 produtos. O que você explica?",
    "opcoes": [
     "O limite é de 20 produtos em destaque",
     "O limite é de 3 produtos em destaque",
     "Não há limite de produtos em destaque",
     "O limite é de 10 produtos em destaque",
     "O limite é de 5 produtos em destaque"
    ],
    "certa": 3,
    "explicacao": "Produtos em Destaque: máximo de 10, com título e descrição da área configuráveis."
   },
   {
    "tema": "Estoque",
    "pergunta": "Com o controle de estoque ligado, o lojista cadastrou a Coca-Cola lata com Estoque 10 e Estoque mínimo 5. Depois de 5 vendas, o estoque chegou a 5 unidades. O que o sistema faz nesse momento?",
    "opcoes": [
     "Envia um e-mail ao lojista pedindo a reposição imediata",
     "Aumenta o preço do produto até chegar o novo estoque",
     "Não faz nada; o mínimo só aparece no relatório mensal",
     "Pausa o produto automaticamente até o lojista repor",
     "Destaca o item em amarelo e mostra no alerta de estoque"
    ],
    "certa": 4,
    "explicacao": "Ao chegar no estoque mínimo, o item fica destacado em amarelo no Cardápio e aparece no Alerta de Estoque, no topo da tela."
   },
   {
    "tema": "Estoque",
    "pergunta": "Em Configurações › Gerais, a opção \"Exibir status de esgotado em produtos e complementos pausados\" está DESLIGADA. O lojista pausou a Batata Frita porque acabou. Como o cliente vê esse produto no cardápio?",
    "opcoes": [
     "O produto some do cardápio e o cliente não o vê",
     "O produto aparece com o preço zerado no cardápio",
     "O produto aparece normal, mas não deixa pedir",
     "O produto aparece com a etiqueta de esgotado",
     "O produto aparece na área de destaques do topo"
    ],
    "certa": 0,
    "explicacao": "Desligado = o produto pausado some do cardápio. Ligado = ele aparece como indisponível/esgotado."
   },
   {
    "tema": "Caixa",
    "pergunta": "O lojista quer parar de usar o gerenciamento de caixa. Foi em Configurações › Gerais para desligar \"Ativar gerenciamento de caixa\", mas o sistema não deixa alterar. Qual é a causa mais provável?",
    "opcoes": [
     "O plano contratado não permite desligar o gerenciamento",
     "O cardápio está fechado pelo horário de funcionamento",
     "Há um caixa aberto, que precisa ser fechado no PDV antes",
     "O WhatsMenu Desktop precisa ser reinstalado no computador",
     "Falta digitar a Senha Financeira antes de salvar a alteração"
    ],
    "certa": 2,
    "explicacao": "Com caixa aberto não dá para alterar: é preciso fechar o caixa no PDV antes."
   },
   {
    "tema": "Garçom",
    "pergunta": "Um garçom consegue lançar pedidos normalmente pelo link das mesas, mas quando o cliente desiste de um item ele não consegue cancelar. O lojista pergunta o motivo. O que você confere no cadastro dele?",
    "opcoes": [
     "Se o cardápio da mesa está em Modo Catálogo ativado",
     "Se a permissão é Gerente, porque só o gerente cancela",
     "Se a mesa em que ele está foi pausada pelo lojista",
     "Se a impressora da cozinha está ligada e configurada",
     "Se ele tem uma Senha Financeira própria cadastrada"
    ],
    "certa": 1,
    "explicacao": "Em Configurações › Mesas › Garçons: só a permissão Gerente cancela pedidos. Conferir também Permitir pedidos e restrição de categorias."
   },
   {
    "tema": "PDV",
    "pergunta": "São 23h30, o cardápio online já fechou pelo horário de funcionamento, e um cliente conhecido liga pedindo uma pizza. O lojista pergunta se consegue lançar o pedido pelo PDV. Qual a resposta certa?",
    "opcoes": [
     "Não, o PDV também fecha junto com o horário do cardápio online",
     "Só consegue se digitar a Senha Financeira para liberar o PDV",
     "Só consegue se lançar o pedido como mesa, nunca como balcão",
     "Sim, o horário vale para o cliente, não para o lançamento no PDV",
     "Só consegue se ativar o Modo Catálogo antes de lançar o pedido"
    ],
    "certa": 3,
    "explicacao": "O PDV lança pedido mesmo com o cardápio fechado: o horário de funcionamento vale para o consumidor."
   },
   {
    "tema": "Pizza",
    "pergunta": "O cliente pediu uma pizza grande meio Calabresa (R$ 50,00) e meio Frango com Catupiry (R$ 55,00), sem borda e sem adicionais. Em Opções de Pizzas, \"Atribuir valor da mais cara\" está LIGADO. Quanto o sistema cobra?",
    "opcoes": [
     "R$ 50,00",
     "R$ 105,00",
     "R$ 52,50",
     "R$ 27,50",
     "R$ 55,00"
    ],
    "certa": 4,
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
     "No primeiro login no painel do lojista",
     "Ao cadastrar o primeiro bairro de frete",
     "Ao abrir o PDV pela primeira vez na loja",
     "Ao ativar o programa de cashback da loja",
     "Ao pagar a primeira fatura da mensalidade"
    ],
    "certa": 1,
    "explicacao": "A Senha Financeira é pedida no primeiro dado sensível, por exemplo o cadastro do primeiro bairro de frete."
   },
   {
    "tema": "Senha Financeira",
    "pergunta": "O lojista abriu o relatório Financeiro e digitou a Senha Financeira. Depois foi para o relatório Mais Vendidos e o sistema pediu a senha de novo. Ele acha que é um erro. O que você responde?",
    "opcoes": [
     "Ele precisa limpar o cache para o sistema guardar a senha",
     "É do navegador: no WhatsMenu Desktop a senha não é pedida",
     "É normal: a senha é pedida em cada relatório aberto",
     "É erro: peça a senha dele para testar no seu acesso",
     "Ele deve desativar a senha em Configurações › Gerais"
    ],
    "certa": 2,
    "explicacao": "É o comportamento normal: a Senha Financeira é pedida em cada relatório. O atendente nunca pede essa senha ao cliente."
   },
   {
    "tema": "Aplicativos",
    "pergunta": "O lojista usava o WhatsMenu Mobile num celular Android. Ele comprou um iPhone e pede o link para instalar o aplicativo nele. Qual a resposta correta para esse caso?",
    "opcoes": [
     "Ele baixa o WhatsMenu Mobile normalmente na App Store do iPhone",
     "Ele instala o WhatsMenu Desktop no iPhone e usa do mesmo jeito",
     "Ele usa o botão Baixar aplicativo do banner no topo do painel",
     "O WhatsMenu Mobile é só Android; o iPhone não tem a mesma solução",
     "Ele instala pelo mesmo APK oficial que usava no celular Android"
    ],
    "certa": 3,
    "explicacao": "O WhatsMenu Mobile é só para Android, instalado pelo APK oficial (não está na Play Store). iPhone não tem essa solução."
   },
   {
    "tema": "Pedidos",
    "pergunta": "Quando o lojista clica em Entregando, o cliente recebe uma mensagem automática dizendo que o pedido saiu para entrega. O lojista quer trocar esse texto por um do jeito da loja. Onde ele altera?",
    "opcoes": [
     "Cardápio › Editar categoria › Disponibilidade",
     "Integrações › WhatsApp › Mensagens do robô",
     "Não é possível alterar, o texto é fixo do sistema",
     "Meu Perfil › Estabelecimento › Descrição",
     "Configurações › Gerais › Textos Padrões"
    ],
    "certa": 4,
    "explicacao": "As mensagens de status (Recebido, Entregando, Retirar, PDV) ficam em Configurações › Gerais › Textos Padrões."
   },
   {
    "tema": "Frete",
    "pergunta": "A loja fica numa cidade pequena, com só 6 bairros, e o lojista cobra o mesmo valor de entrega para todos. Ele pergunta se pode cadastrar um bairro só chamado \"Todos\" para facilitar. Qual a orientação correta?",
    "opcoes": [
     "Cadastrar bairro por bairro, cada um com tempo e valor",
     "Cadastrar um bairro \"Todos\" com o valor único da entrega",
     "Ativar o frete por km junto com o frete por bairro",
     "Cadastrar só o bairro do centro e deixar os outros vazios",
     "Deixar o valor vazio para o cliente ver \"a consultar\""
    ],
    "certa": 0,
    "explicacao": "Sempre bairro por bairro, nunca \"Todos\", mesmo em cidade pequena e com valor igual."
   },
   {
    "tema": "Frete",
    "pergunta": "O lojista cadastrou frete por bairro para a cidade dele e quer usar também frete por quilômetro para atender uma área rural. Ele pergunta se pode deixar os dois tipos de frete ativos ao mesmo tempo. O que você responde?",
    "opcoes": [
     "Pode, desde que as cidades cadastradas sejam diferentes",
     "Pode, mas só se ativar antes o Modo Catálogo na loja",
     "Não deve usar os dois tipos de frete ao mesmo tempo",
     "Pode, mas só no plano pago com integração do ASAAS",
     "Pode, e o sistema escolhe sempre o frete mais barato"
    ],
    "certa": 2,
    "explicacao": "Não usar frete por bairro e por quilômetro ao mesmo tempo."
   },
   {
    "tema": "Taxas",
    "pergunta": "O restaurante cobra 10% de serviço do garçom e quer que essa taxa entre sozinha em toda comanda de mesa, sem o operador lembrar de adicionar. Como configurar?",
    "opcoes": [
     "Desconto Progressivo: criar um desconto de 10% para mesas",
     "Meu Perfil › Taxas: 10%, marcar Mesas e cobrar automaticamente",
     "Cupons: criar um cupom de 10% negativo para todas as mesas",
     "Configurações › Mesas: ligar a opção taxa do garçom de 10%",
     "Cardápio: criar um produto Garçom com preço de R$ 10,00"
    ],
    "certa": 1,
    "explicacao": "Em Meu Perfil › Taxas: nome Garçom, Porcentagem 10%, marcar Mesas e \"cobrar automaticamente\". No fechamento da comanda dá para remover."
   },
   {
    "tema": "Cupons",
    "pergunta": "O lojista criou um cupom do tipo Primeira Compra. Um cliente que já pediu antes tentou usar o cupom de novo e o sistema não deixou. Como o sistema identifica que a pessoa já tinha feito pedido?",
    "opcoes": [
     "Pelo número de WhatsApp do cliente",
     "Pelo e-mail cadastrado no cardápio",
     "Pelo IP do celular do cliente",
     "Pelo CPF informado no pedido",
     "Pelo endereço de entrega salvo"
    ],
    "certa": 0,
    "explicacao": "O cupom de Primeira Compra identifica pelo WhatsApp se a pessoa já fez pedido na loja."
   },
   {
    "tema": "Encomendas",
    "pergunta": "Em Configurações › Agendamentos, o lojista colocou \"Disponibilizar a partir de 0 dias\". Um cliente quer encomendar um bolo para hoje à noite. O que esse 0 significa?",
    "opcoes": [
     "Não há limite máximo de antecedência",
     "As encomendas estão desativadas na loja",
     "O cliente só pode encomendar para amanhã",
     "Cada encomenda precisa de aprovação manual",
     "O cliente pode encomendar para o mesmo dia"
    ],
    "certa": 4,
    "explicacao": "0 = pode encomendar para o mesmo dia. Com 2, só com 2 dias de antecedência."
   },
   {
    "tema": "Pizza",
    "pergunta": "Em Opções de Pizzas estão LIGADOS \"Permitir complementos para cada sabor\" e \"Dividir complemento por cada sabor\". O cliente pede uma pizza de 2 sabores e coloca Bacon extra (R$ 6,00) só numa das metades. Quanto o Bacon custa nessa metade?",
    "opcoes": [
     "R$ 12,00",
     "R$ 0,00",
     "R$ 6,00",
     "R$ 3,00",
     "R$ 1,50"
    ],
    "certa": 3,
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
     "Ativar o Modo Catálogo no delivery e desativar depois do feriado",
     "Pausar todas as categorias do cardápio e despausar depois do feriado",
     "Trocar o fuso horário da loja só durante o dia do feriado",
     "Apagar os horários de amanhã e cadastrar tudo de novo no dia seguinte",
     "Marcar \"Fechar?\" no fechamento fora do horário e escolher a data de reabertura"
    ],
    "certa": 4,
    "explicacao": "Em Meu Perfil › Horário de funcionamento, o fechamento fora do horário programado fecha a loja e reabre sozinho na data escolhida."
   },
   {
    "tema": "Horário",
    "pergunta": "O restaurante funciona no almoço, das 11h às 15h, fecha à tarde e reabre no jantar, das 18h às 23h. O lojista quer que o cardápio fique fechado entre 15h e 18h. Como cadastrar o horário?",
    "opcoes": [
     "Cadastrar 11h–23h e pausar a loja à tarde manualmente",
     "Cadastrar um único horário das 11h às 23h",
     "Usar a Disponibilidade de cada produto do cardápio",
     "Cadastrar dois períodos separados no mesmo dia",
     "Não é possível ter dois turnos no mesmo dia"
    ],
    "certa": 3,
    "explicacao": "Dois turnos no mesmo dia são cadastrados como períodos separados."
   },
   {
    "tema": "Estabelecimento",
    "pergunta": "A loja tem pedido mínimo para entrega de R$ 30,00 e o bairro do cliente tem taxa de entrega de R$ 5,00. O cliente colocou R$ 27,00 em produtos no carrinho. O que acontece quando ele tenta finalizar?",
    "opcoes": [
     "Depende de o frete da loja ser por bairro ou por quilômetro",
     "Não atinge o mínimo, porque o mínimo não conta a taxa de entrega",
     "Finaliza normal, porque com a taxa o total passa de R$ 30,00",
     "Finaliza com um desconto automático da diferença para o mínimo",
     "Finaliza e o sistema cobra mais R$ 3,00 para completar o mínimo"
    ],
    "certa": 1,
    "explicacao": "O pedido mínimo é calculado sem a taxa de entrega."
   },
   {
    "tema": "Estabelecimento",
    "pergunta": "O lojista cadastrou o WhatsApp da loja no campo Telefone de contato, em Meu Perfil › Estabelecimento. Ele tem medo de receber muitas mensagens de curiosos. Quem consegue ver esse telefone?",
    "opcoes": [
     "Só os clientes que têm um pedido em andamento",
     "Só quem tem a Senha Financeira da loja",
     "Só o suporte e os atendentes do WhatsMenu",
     "Ninguém, porque é um dado só para uso interno",
     "Qualquer pessoa que abrir o cardápio da loja"
    ],
    "certa": 0,
    "explicacao": "O telefone de contato só fica visível para clientes com pedido em andamento."
   },
   {
    "tema": "Promoção",
    "pergunta": "O X-Burger custa R$ 40,00. O lojista ativou a promoção de R$ 32,00 só para Delivery/Agendamento e deixou a parte da Mesa desligada. Por quanto o X-Burger sai para quem pede na mesa?",
    "opcoes": [
     "O produto deixa de aparecer para os pedidos de mesa",
     "Por R$ 32,00, porque a promoção vale para todos os canais",
     "Pelo preço normal, porque a promoção da mesa é separada",
     "Pelo preço de R$ 0,00 até a promoção ser ajustada",
     "O sistema bloqueia os pedidos de mesa desse produto"
    ],
    "certa": 2,
    "explicacao": "Promoção de Delivery/Agendamento e de Mesa são ativadas separadamente; a mesa segue com o preço normal."
   },
   {
    "tema": "Disponibilidade",
    "pergunta": "O lojista vende Coca-Cola 2 L no delivery, mas não quer que ela apareça para os clientes que pedem pela mesa, só a lata. Ele não quer pausar o produto. Como fazer?",
    "opcoes": [
     "Pausar o produto só durante o horário das mesas",
     "Colocar o preço de mesa do produto como zero",
     "Desmarcar Mesa na Disponibilidade do produto",
     "Restringir o cardápio de todos os garçons da loja",
     "Excluir o produto e cadastrar de novo só no delivery"
    ],
    "certa": 2,
    "explicacao": "Na Disponibilidade do produto, desmarcar Mesa faz o item não aparecer para mesas."
   },
   {
    "tema": "PDV",
    "pergunta": "No caixa do PDV existem os botões Entrada e Saída. O operador colocou R$ 50,00 de troco na gaveta e depois pagou R$ 80,00 ao fornecedor de gás com dinheiro do caixa. Como lançar cada um?",
    "opcoes": [
     "Nenhum dos dois, porque só pedidos entram no caixa",
     "Troco como Entrada e pagamento do fornecedor como Saída",
     "Os dois como Entrada, porque o caixa ainda está aberto",
     "Troco como Saída e pagamento do fornecedor como Entrada",
     "Os dois como Saída, porque nenhum deles é um pedido"
    ],
    "certa": 1,
    "explicacao": "Entrada: dinheiro que entra fora de pedido (ex.: troco na gaveta). Saída: retirada, sangria ou pagamento a fornecedor."
   },
   {
    "tema": "Encomendas",
    "pergunta": "Em Configurações › Agendamentos existe a opção \"Registrar pedidos no caixa\". O cliente encomendou na segunda um bolo para entregar no sábado. O que essa opção define?",
    "opcoes": [
     "Se a encomenda é impressa no caixa assim que o cliente faz o pedido",
     "Se a encomenda pode ser paga no fiado quando o cliente retirar",
     "Se a encomenda cobra uma taxa extra no caixa no dia da entrega",
     "Se o PDV fica bloqueado até o dia da entrega da encomenda",
     "Se a encomenda entra no caixa no dia do pedido ou no dia da entrega"
    ],
    "certa": 4,
    "explicacao": "Define se a encomenda é registrada no caixa no dia em que foi pedida ou no dia da entrega."
   },
   {
    "tema": "Encomendas",
    "pergunta": "O lojista configurou o máximo de 20 agendamentos por dia, porque a cozinha não dá conta de mais. Hoje já entraram 20 encomendas para sexta-feira. O que acontece quando o 21º cliente tenta agendar para sexta?",
    "opcoes": [
     "O sistema cancela a encomenda mais antiga do dia",
     "A encomenda é transferida para uma mesa da loja",
     "O limite aumenta sozinho para 30 encomendas",
     "A sexta fica bloqueada para novas encomendas",
     "O sistema aceita e só avisa o lojista do excesso"
    ],
    "certa": 3,
    "explicacao": "Ao atingir o máximo por dia, o sistema bloqueia novas encomendas para aquele dia."
   },
   {
    "tema": "Integrações",
    "pergunta": "O lojista integrou a Keeta ao WhatsMenu e agora quer chamar um motoboy terceirizado pela própria integração da Keeta, como faz no iFood. Qual é a resposta correta?",
    "opcoes": [
     "A integração só recebe pedidos; motoboy terceirizado é só via iFood",
     "É preciso contratar o plano Enterprise para liberar o motoboy",
     "A integração da Keeta já oferece motoboy terceirizado pelo painel",
     "Basta ativar a opção Keeta no cadastro de Entregadores da loja",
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
     "Entra como desconto no total da comanda da mesa",
     "Entra sozinha e não pode ser retirada da comanda",
     "Aparece para o operador escolher se quer cobrar",
     "Aparece só nos pedidos de delivery e de encomenda",
     "Não aparece, porque não é cobrada automaticamente"
    ],
    "certa": 2,
    "explicacao": "Taxa ativa sem cobrança automática aparece para selecionar no fechamento. Taxa desativada não aparece."
   },
   {
    "tema": "Pizza",
    "pergunta": "A pizzaria tem os tamanhos Broto, Média e Grande. O lojista quer que a Broto aceite só 1 sabor e a Grande aceite até 3. O que define quantos sabores o cliente pode escolher?",
    "opcoes": [
     "A borda escolhida pelo cliente na hora do pedido",
     "O preço de cada sabor cadastrado no cardápio",
     "As Opções de Pizzas em Configurações › Gerais",
     "O tipo de categoria Padrão em vez de categoria Pizza",
     "O cadastro de cada tamanho, de 1 a 4 sabores"
    ],
    "certa": 4,
    "explicacao": "Cada tamanho cadastrado na categoria Pizza define a quantidade de sabores, de 1 a 4."
   },
   {
    "tema": "PDV",
    "pergunta": "O operador de caixa esqueceu a senha que usa para abrir o caixa no PDV e está parado no Login Caixa. O lojista pede ajuda ao suporte. Quem resolve e como?",
    "opcoes": [
     "O lojista, em Configurações › Caixas › Editar, com a Senha Financeira",
     "O operador, clicando em Esqueci minha senha na tela do PDV",
     "O operador, pelo WhatsMenu Mobile, na aba de configurações",
     "O suporte, pedindo a senha antiga do operador para trocar por outra",
     "Ninguém: é obrigatório apagar e criar outro operador do zero"
    ],
    "certa": 0,
    "explicacao": "Quem tem acesso ao painel redefine em Configurações › Caixas › Editar ao lado do operador › nova senha › Salvar, com a Senha Financeira."
   },
   {
    "tema": "Relatórios",
    "pergunta": "O lojista abriu Relatórios › Entregadores para pagar os motoboys da semana, mas o relatório veio zerado, mesmo com várias entregas feitas. Qual é a causa mais comum?",
    "opcoes": [
     "O caixa estava fechado durante as entregas da semana",
     "O frete da loja está configurado por quilômetro",
     "A Senha Financeira expirou e precisa ser criada de novo",
     "Os pedidos não tinham entregador marcado na tela Pedidos",
     "Os entregadores não têm CPF preenchido no cadastro"
    ],
    "certa": 3,
    "explicacao": "O relatório depende de informar o entregador responsável em cada pedido, na tela Pedidos."
   },
   {
    "tema": "Suporte",
    "pergunta": "Um lojista chama dizendo que, ao abrir o link do cardápio, aparece \"Página não encontrada\" para ele e para os clientes. O que você verifica antes de qualquer outra coisa?",
    "opcoes": [
     "Se o Modo Catálogo está ligado no delivery",
     "Se existe bloqueio financeiro na conta da loja",
     "Se a impressora da loja está ligada e testada",
     "Se o frete por bairro está com os bairros certos",
     "Se o horário de funcionamento está configurado"
    ],
    "certa": 1,
    "explicacao": "Verifique o bloqueio financeiro antes de qualquer coisa e não faça liberação emergencial sem bloqueio confirmado."
   },
   {
    "tema": "Estoque",
    "pergunta": "O lojista quer controlar o estoque só das bebidas, contando as latas. Os lanches são feitos na hora e ele não quer controlar quantidade deles. Isso é possível?",
    "opcoes": [
     "Só com o WhatsMenu Desktop instalado no computador",
     "Não: ao ligar, o controle vale para o cardápio inteiro",
     "Só por categoria inteira, nunca produto por produto",
     "Só usando o PDV Novo, o sistema antigo não permite",
     "Sim: liga o controle e deixa os lanches em \"Sempre disponível\""
    ],
    "certa": 4,
    "explicacao": "Dá para ligar o Controle de Estoque e deixar os produtos que não serão controlados como \"Sempre disponível\"."
   },
   {
    "tema": "Encomendas",
    "pergunta": "Em Configurações › Agendamentos, o lojista colocou \"Agrupar a cada 30 minutos\". O cliente vai escolher o horário para retirar o bolo. Que horários ele vê?",
    "opcoes": [
     "Trinta horários diferentes espalhados pelo dia",
     "De hora em hora, porque 30 é o tempo de preparo",
     "Qualquer minuto, escolhido livremente pelo cliente",
     "De 30 em 30 minutos: 12:00, 12:30, 13:00…",
     "Só um horário fixo por dia, definido pelo lojista"
    ],
    "certa": 3,
    "explicacao": "O agrupamento define o intervalo entre os horários oferecidos ao cliente."
   },
   {
    "tema": "Garçom",
    "pergunta": "O restaurante tem um garçom que trabalha só no bar e deve lançar apenas bebidas, sem ver os pratos. O lojista quer que ele só enxergue a categoria de bebidas. Onde configura?",
    "opcoes": [
     "Meu Perfil › Taxas › taxa específica do bar",
     "Configurações › Mesas › Garçons › Restringir cardápio",
     "Permissão Gerente no cadastro desse garçom",
     "Configurações › Gerais › Modo Catálogo na mesa",
     "Cardápio › Disponibilidade das categorias de pratos"
    ],
    "certa": 1,
    "explicacao": "Restringir cardápio escolhe as categorias que aquele garçom pode lançar."
   },
   {
    "tema": "Relatórios",
    "pergunta": "O dono do restaurante quer saber quanto cada garçom vendeu no mês passado e quantos pedidos cada um fez, para pagar a comissão. Em qual relatório ele encontra isso?",
    "opcoes": [
     "Relatórios › Pedidos Mensais, na aba Mesa",
     "Relatórios › Fechamento de Caixa mensal",
     "Relatórios › Mais Vendidos, ordenado por valor",
     "Relatórios › Entregadores, filtrando o mês",
     "Indicadores › Top entregadores do período"
    ],
    "certa": 0,
    "explicacao": "Em Pedidos Mensais, a aba Mesa lista quanto cada garçom vendeu e quantos pedidos fez."
   },
   {
    "tema": "Cardápio",
    "pergunta": "O lojista quer que a categoria Bebidas apareça antes da categoria Sobremesas no cardápio, porque hoje ela está no final. Como ele muda a ordem das categorias?",
    "opcoes": [
     "Renomear as categorias com números na frente",
     "Mudar a Disponibilidade de cada categoria",
     "Reordenar Cardápio: segurar 1 segundo e arrastar",
     "Excluir a categoria e criar de novo no topo",
     "Não é possível, a ordem é pela data de criação"
    ],
    "certa": 2,
    "explicacao": "Em Reordenar Cardápio, segure 1 segundo e arraste; a ordem reflete na loja."
   }
  ]
 }
];
