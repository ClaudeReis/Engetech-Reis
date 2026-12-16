// ============================================================================
// BLOG — conteúdo dos artigos (config-driven).
// Um objeto por post. O índice (app/blog/page.jsx) lista os cards e o template
// components/BlogPost.jsx renderiza o post a partir daqui. Escreva o conteúdo
// AQUI, não no JSX.
//
// Modelo de cada post:
// - slug: vira a URL /blog/{slug}/ (kebab-case, com a palavra-chave).
// - titleTag: ≤60 chars JÁ CONTANDO o sufixo " | EngeTech Reis" que a página
//   acrescenta. Palavra-chave primeiro (regra do Google já usada no site).
// - metaDescription: ~155 chars, com a palavra-chave e uma promessa clara.
// - h1: título visível (pode ser mais longo que o titleTag).
// - excerpt: resumo do card no índice.
// - keyword: intenção-alvo do artigo (só referência interna).
// - category: rótulo curto pro card e o eyebrow.
// - date: publicação no formato AAAA-MM-DD (usado no <time> e no JSON-LD).
// - readingTime: minutos de leitura (string curta, ex.: "6 min").
// - body: array de blocos renderizados na ordem. Tipos suportados:
//     { type: "p",  text }                     parágrafo (aceita <strong>/<a> via html)
//     { type: "h2", text }                     subtítulo de seção
//     { type: "ul", items: [] }                lista com marcadores
//     { type: "quote", text }                  destaque/citação
// Regra de conteúdo: nunca prometer resultado ou métrica que não seja real.
// ============================================================================

export const POSTS = [
  {
    slug: "agencia-ou-freelancer-para-fazer-site",
    titleTag: "Agência ou Freelancer para Fazer Site?",
    metaDescription:
      "Agência ou freelancer para fazer site: veja as diferenças de cada fornecedor e as perguntas que protegem a sua empresa antes de fechar o contrato.",
    h1: "Agência, freelancer ou criador de site: como escolher quem faz o seu",
    excerpt:
      "As diferenças entre agência, freelancer e criador de site, e as perguntas que você precisa fazer antes de fechar: domínio, entrega e manutenção.",
    keyword: "agência ou freelancer para fazer site",
    category: "Contratação",
    date: "2026-12-16",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "Decidido que a empresa precisa de um site, aparece outra dúvida: com quem fazer? Agência, freelancer ou aquele conhecido que \"mexe com site\"? Não existe resposta certa pra todo mundo, e o rótulo importa menos do que parece. Este texto ajuda a escolher <strong>agência ou freelancer pra fazer site</strong> olhando o que realmente protege você. Se a dúvida é sobre o produto, e não sobre quem faz, leia antes <a href=\"/blog/template-pronto-ou-site-sob-medida/\">template pronto ou site sob medida</a>. E se quer entender o que pesa no valor, veja <a href=\"/blog/quanto-custa-um-site-profissional/\">quanto custa um site profissional</a>. Aqui o foco é o fornecedor.",
      },
      { type: "h2", text: "Os três tipos de fornecedor" },
      {
        type: "ul",
        items: [
          "<strong>Freelancer.</strong> Uma pessoa só, que faz o projeto do começo ao fim. Costuma ter contato mais direto e trabalhar com projetos menores. O ponto de atenção é depender de uma única pessoa: se ela some ou muda de área, você precisa de alguém que assuma.",
          "<strong>Agência.</strong> Uma equipe com divisão de funções, como design, texto e programação. Tende a ter processo mais organizado e cobrir mais frentes, como anúncios e redes sociais. O ponto de atenção é o atendimento: em estrutura grande, o seu projeto pequeno pode ficar em segundo plano.",
          "<strong>Criador de site ou plataforma.</strong> Serviços em que você mesmo monta o site a partir de modelos, ou contrata alguém que usa uma plataforma fechada. É prático, mas o site fica preso àquela plataforma, com menos liberdade pra mudar e pra ser encontrado no Google.",
        ],
      },
      {
        type: "p",
        html: "Repare que tamanho não garante qualidade. Tem freelancer excelente e agência que entrega pouco. O que diferencia é o que está combinado, por escrito, antes de começar.",
      },
      { type: "h2", text: "Perguntas que valem mais que o rótulo" },
      {
        type: "p",
        html: "Faça estas perguntas a qualquer fornecedor. A forma como ele responde já diz muito.",
      },
      {
        type: "ul",
        items: [
          "<strong>O domínio fica em nome de quem?</strong> Tem que ser o seu CPF ou o CNPJ da empresa. Se o domínio ficar no nome do fornecedor, você pode perder o endereço do site se a relação acabar. Veja mais em <a href=\"/blog/como-escolher-nome-de-dominio-do-site/\">como escolher o nome de domínio</a>.",
          "<strong>O que vem na entrega?</strong> Quantas páginas, se o site funciona bem no celular, se inclui o básico de SEO, o certificado de segurança e a hospedagem, e quantas rodadas de ajuste estão previstas.",
          "<strong>Quem cuida do site depois de publicado?</strong> Site precisa de atualização e cuidado contínuo. Entenda o que isso envolve em <a href=\"/blog/por-que-site-precisa-de-manutencao/\">por que todo site precisa de manutenção</a>, e pergunte se está incluso ou se é cobrado à parte.",
          "<strong>Qual é o prazo e o que eu preciso entregar?</strong> Um fornecedor sério explica as etapas e o material que ele espera de você. Confira o que costuma pesar no prazo em <a href=\"/blog/quanto-tempo-demora-construir-um-site/\">quanto tempo demora pra construir um site</a>.",
          "<strong>Posso ver trabalhos reais?</strong> Peça exemplos de sites no ar e, se possível, converse com algum cliente. Desconfie de portfólio que só tem imagens.",
          "<strong>Os arquivos e acessos são meus?</strong> Você deve receber os acessos ao site, à hospedagem e ao domínio, e não depender do fornecedor pra tudo.",
        ],
      },
      { type: "h2", text: "Sinais de alerta" },
      {
        type: "ul",
        items: [
          "Promessa de resultado garantido, como \"primeiro lugar no Google\".",
          "Preço muito abaixo do mercado, sem explicar o que está incluso.",
          "Resposta vaga sobre o domínio, a hospedagem e quem tem os acessos.",
          "Nenhum contrato ou combinado por escrito.",
          "Pressa pra fechar, sem entender o seu negócio antes.",
        ],
      },
      { type: "h2", text: "Como decidir" },
      {
        type: "p",
        html: "Pense no que o seu negócio precisa. Se o projeto é simples e você quer falar direto com quem faz, um freelancer confiável resolve. Se precisa de várias frentes ao mesmo tempo, uma agência pode fazer sentido. O que não muda é a lista de perguntas acima. Compare dois ou três fornecedores com ela na mão, e dê preferência a quem explica as coisas com clareza, mesmo que o orçamento não seja o menor. Todo esse caminho, do domínio à publicação, está no <a href=\"/blog/como-criar-um-site-para-empresa-passo-a-passo/\">guia de como criar um site para a sua empresa</a>.",
      },
      {
        type: "p",
        html: "A EngeTech Reis é um estúdio pequeno, com atendimento direto com quem faz o projeto, no Rio de Janeiro. Domínio no seu nome, entrega explicada antes de começar e acompanhamento depois do ar. Conheça o <a href=\"/site-institucional/\">site institucional</a> e a <a href=\"/criar-landing-page/\">criação de landing page</a>, ou chame no WhatsApp e conte o seu caso.",
      },
    ],
    faqs: [
      {
        q: "Agência ou freelancer: qual é melhor pra fazer um site?",
        a: "Depende do projeto. Freelancer costuma servir bem a projetos mais simples, com contato direto. Agência faz sentido quando você precisa de várias frentes juntas. Mais importante que o rótulo é o que está combinado: domínio, entrega e manutenção.",
      },
      {
        q: "O domínio pode ficar no nome de quem faz o site?",
        a: "O ideal é que fique no seu CPF ou no CNPJ da empresa. Se estiver no nome do fornecedor, você corre o risco de perder o endereço do site caso a relação termine.",
      },
      {
        q: "O que perguntar antes de contratar alguém pra fazer o meu site?",
        a: "Pergunte em nome de quem fica o domínio, o que vem na entrega, quem cuida do site depois de publicado, qual o prazo, se há trabalhos reais pra ver e se os acessos serão seus.",
      },
      {
        q: "Criador de site de plataforma é uma boa opção?",
        a: "Pode servir pra algo simples e provisório, mas o site fica preso à plataforma, com menos liberdade de mudança e de otimização pro Google. Pese isso antes de decidir.",
      },
    ],
  },
  {
    slug: "como-saber-quantas-pessoas-visitam-meu-site",
    titleTag: "Como Saber Quantas Pessoas Visitam Seu Site",
    metaDescription:
      "Como saber quantas pessoas visitam o seu site: Google Analytics e Search Console em linguagem simples, os 4 números que importam e o que pode ignorar.",
    h1: "Como saber quantas pessoas visitam o seu site (e o que olhar)",
    excerpt:
      "Google Analytics e Search Console sem complicação: como ver quantas pessoas visitam o site, de onde vêm e quais 4 números realmente importam.",
    keyword: "como saber quantas pessoas visitam meu site",
    category: "Resultados",
    date: "2026-12-09",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "Você publicou o site e agora quer saber se alguém está entrando. Dá pra descobrir isso de graça, e sem entender de tecnologia. O segredo é não se perder: as ferramentas mostram dezenas de números, e só alguns ajudam a decidir alguma coisa. Este texto mostra <strong>como saber quantas pessoas visitam o seu site</strong> e quais números vale acompanhar. É o último passo do <a href=\"/blog/como-criar-um-site-para-empresa-passo-a-passo/\">guia de como criar um site para a sua empresa</a>: medir.",
      },
      { type: "h2", text: "As duas ferramentas gratuitas que você precisa conhecer" },
      {
        type: "p",
        html: "O Google oferece duas, e elas respondem perguntas diferentes.",
      },
      {
        type: "ul",
        items: [
          "<strong>Google Analytics</strong> mostra o que acontece dentro do site: quantas pessoas entraram, de onde vieram, quais páginas viram e o que fizeram lá.",
          "<strong>Google Search Console</strong> mostra o que acontece antes da visita: quantas vezes o site apareceu nas buscas, por quais palavras e quantas pessoas clicaram.",
        ],
      },
      {
        type: "p",
        html: "Pra enxergar visitas, o Analytics precisa estar instalado no site. Peça pra quem construiu o seu site conferir isso, porque o Analytics só conta a partir do dia em que é ligado, e não recupera o que passou. O Search Console precisa que você confirme que é o dono do site. Se ele ainda não está configurado, o passo a passo está em <a href=\"/blog/site-novo-nao-aparece-no-google-quanto-tempo/\">site novo não aparece no Google</a>. Se você usa um site com formulário ou analytics, lembre também de conferir a <a href=\"/blog/lgpd-politica-de-privacidade-no-site/\">política de privacidade e o aviso de cookies</a>, porque a medição coleta dados dos visitantes.",
      },
      { type: "h2", text: "Os 4 números que importam" },
      {
        type: "p",
        html: "Esqueça a maior parte dos painéis. Pra um negócio local, quatro informações já contam a história.",
      },
      {
        type: "ul",
        items: [
          "<strong>Visitas.</strong> Quantas pessoas entraram no site no período. Olhe a tendência de mês a mês, e não o número isolado: o que importa é se está crescendo, caindo ou parado.",
          "<strong>Origem.</strong> De onde as pessoas vieram: busca no Google, Instagram, link direto, Perfil da Empresa no Google. Isso mostra qual esforço de divulgação está funcionando.",
          "<strong>Páginas mais vistas.</strong> O que as pessoas realmente querem ver. Se a página de um serviço é a mais acessada, vale caprichar nela e destacá-la.",
          "<strong>Cliques no WhatsApp.</strong> É o número mais próximo de cliente de verdade, porque mostra quem decidiu falar com você. Ele não vem pronto: precisa ser configurado no site como um evento. Peça isso a quem fez o seu site.",
        ],
      },
      {
        type: "p",
        html: "No Search Console, olhe também as <strong>consultas</strong>, que são as palavras que levaram alguém ao seu site. Elas mostram como o seu cliente realmente procura o que você vende, e muitas vezes é diferente do jeito que você descreveria o serviço.",
      },
      { type: "h2", text: "O que você pode ignorar" },
      {
        type: "ul",
        items: [
          "<strong>Número alto sem contexto.</strong> Mil visitas de gente que não é seu cliente valem menos que trinta de quem está na sua região e procurando o seu serviço.",
          "<strong>Tempo na página e taxa de rejeição</strong>, quando analisados sozinhos. Uma página de contato rápida e eficiente pode ter pouco tempo de leitura e cumprir perfeitamente o seu papel.",
          "<strong>Relatórios longos</strong> com gráficos que você não sabe como usar. Se um número não muda uma decisão, não precisa acompanhar.",
          "<strong>Os seus próprios acessos.</strong> Se você e a sua equipe entram no site toda hora, isso infla a conta. Tenha isso em mente ao comparar períodos.",
        ],
      },
      { type: "h2", text: "Com que frequência olhar" },
      {
        type: "p",
        html: "Uma vez por mês é suficiente pra maioria dos negócios locais. Site novo leva um tempo pra ganhar visitas, então olhar todo dia só gera ansiedade. Reserve um momento fixo, anote os quatro números numa planilha simples e compare com o mês anterior. Se as visitas estão baixas, o problema pode estar em ser encontrado, e aí vale ler <a href=\"/blog/por-que-meu-negocio-nao-aparece-no-google/\">por que seu negócio não aparece no Google</a> e cuidar do <a href=\"/blog/google-meu-negocio-guia-completo/\">Perfil da Empresa no Google</a>. Se as visitas existem mas ninguém chama no WhatsApp, o problema é de conversão, e o ajuste costuma estar nos textos e na chamada pra ação.",
      },
      {
        type: "p",
        html: "Medir faz parte de ter um site que trabalha por você, e é algo que a EngeTech Reis deixa combinado desde o início do projeto de um <a href=\"/site-institucional/\">site institucional</a> ou de uma <a href=\"/criar-landing-page/\">landing page</a>. Se quiser entender como isso ficaria no seu caso, é só chamar no WhatsApp.",
      },
    ],
    faqs: [
      {
        q: "Como saber quantas pessoas visitam meu site?",
        a: "Instale o Google Analytics, que é gratuito, e acompanhe o número de visitas no período. Pra ver quantas vezes o site apareceu no Google e quantas pessoas clicaram, use também o Google Search Console.",
      },
      {
        q: "Google Analytics e Search Console são a mesma coisa?",
        a: "Não. O Search Console mostra o que acontece antes da visita, como aparições e cliques nas buscas. O Analytics mostra o que acontece dentro do site, como quantas pessoas entraram e o que fizeram.",
      },
      {
        q: "Quais números eu devo acompanhar?",
        a: "Quatro são suficientes pra um negócio local: visitas, origem das visitas, páginas mais vistas e cliques no botão de WhatsApp. Compare com o mês anterior em vez de olhar o número isolado.",
      },
      {
        q: "Consigo ver os visitantes de antes de instalar o Analytics?",
        a: "Não. O Analytics só registra a partir do dia em que é instalado. O Search Console também só passa a mostrar dados depois de configurado, por isso vale ligar as duas ferramentas logo que o site vai ao ar.",
      },
    ],
  },
  {
    slug: "lgpd-politica-de-privacidade-no-site",
    titleTag: "Política de Privacidade no Site e a LGPD",
    metaDescription:
      "Política de privacidade no site e LGPD: quando a sua empresa precisa, o que escrever, como avisar sobre cookies e o que conferir antes de publicar.",
    h1: "LGPD e política de privacidade: o que o site da sua empresa precisa ter",
    excerpt:
      "Quando o site precisa de política de privacidade, o que ela deve dizer, como tratar o aviso de cookies e o que levar pra um advogado conferir.",
    keyword: "política de privacidade no site lgpd",
    category: "Primeiros passos",
    date: "2026-12-02",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "Se o seu site recebe nome, telefone ou e-mail de alguém, ou mede quem visita, ele está lidando com dados pessoais. E isso é assunto da LGPD, a Lei Geral de Proteção de Dados (Lei nº 13.709, de 2018). Falar de <strong>política de privacidade no site</strong> e LGPD costuma assustar, mas o começo é simples: saber o que o seu site coleta e contar isso ao visitante com clareza. Um aviso importante antes: este texto é uma orientação prática pra dono de negócio, não é aconselhamento jurídico. Valide o seu caso com um advogado.",
      },
      { type: "h2", text: "Quando o site precisa de política de privacidade" },
      {
        type: "p",
        html: "A pergunta que resolve é: o site coleta ou repassa algum dado que identifica ou pode identificar uma pessoa? Se a resposta é sim, o visitante tem direito de saber o que acontece com esse dado, e a política de privacidade é o lugar de explicar. Os casos mais comuns em site de pequena empresa:",
      },
      {
        type: "ul",
        items: [
          "<strong>Formulário</strong> de contato, orçamento, agendamento ou lista de e-mails.",
          "<strong>Cookies</strong> e ferramentas parecidas, que guardam informação no navegador de quem visita.",
          "<strong>Analytics</strong>, como o Google Analytics, que mede visitas e comportamento no site.",
          "<strong>Pixels de anúncio</strong>, usados por quem anuncia no Google ou no Instagram e Facebook.",
          "<strong>Recursos de terceiros</strong>, como chat, mapa ou vídeo incorporado, que podem coletar dados por conta própria.",
        ],
      },
      {
        type: "p",
        html: "Um site que só tem botão de WhatsApp também merece atenção. A conversa acontece fora do site, mas você passa a receber nome e número de quem chamou, e precisa cuidar disso do mesmo jeito. Na prática, é difícil encontrar um site de empresa que não trate dado nenhum.",
      },
      { type: "h2", text: "O que a política precisa dizer" },
      {
        type: "p",
        html: "Escreva em linguagem que o seu cliente entende. A política deve responder, no mínimo:",
      },
      {
        type: "ul",
        items: [
          "<strong>Quem é o responsável</strong> pelos dados: nome da empresa ou do profissional e um canal de contato.",
          "<strong>Quais dados são coletados</strong>, tanto os que a pessoa digita quanto os que o site registra sozinho.",
          "<strong>Pra que</strong> cada dado é usado, como responder um orçamento ou medir visitas.",
          "<strong>Com quem são compartilhados</strong>, por exemplo ferramentas de análise, anúncio, e-mail ou hospedagem.",
          "<strong>Por quanto tempo</strong> ficam guardados, ou qual critério define isso.",
          "<strong>Quais são os direitos do titular</strong>, como pedir acesso, correção ou exclusão, e como fazer esse pedido.",
        ],
      },
      {
        type: "p",
        html: "Não copie a política de outro site. Ela descreve o que aquela empresa faz, não a sua, e um texto que promete o que você não cumpre é pior do que um texto curto e verdadeiro. Modelos prontos e geradores servem de rascunho, desde que alguém ajuste ao seu caso e revise.",
      },
      { type: "h2", text: "E o aviso de cookies?" },
      {
        type: "p",
        html: "Nem todo cookie é igual. Alguns são necessários pro site funcionar. Outros servem pra medir audiência ou direcionar anúncio. Pra esses que não são necessários, o caminho mais seguro, quando você se apoia no consentimento do visitante, é pedir antes de ativar e deixar recusar com a mesma facilidade de aceitar. Uma faixa que só diz \"ao continuar navegando você concorda\" não dá escolha nenhuma. O aviso deve ser curto, explicar o que está em jogo e levar pra política completa. A ANPD, a autoridade que cuida do assunto no Brasil, publicou um guia orientativo sobre cookies que vale como referência pro advogado e pra quem monta o site.",
      },
      { type: "h2", text: "Cuidados que não ficam no texto" },
      {
        type: "p",
        html: "Publicar a política é só uma parte. No formulário, peça apenas o que você vai usar: se o orçamento só precisa de nome e WhatsApp, não peça CPF. Limite quem tem acesso às mensagens recebidas, apague o que não precisa mais guardar e mantenha o site com <a href=\"/blog/site-nao-seguro-certificado-ssl-https/\">certificado SSL</a>, pra que os dados não trafeguem abertos. Se o seu negócio lida com informação de saúde, como clínica ou consultório, o cuidado precisa ser maior, porque a lei trata esse tipo de dado como sensível.",
      },
      { type: "h2", text: "O que conferir antes de publicar" },
      {
        type: "ul",
        items: [
          "Você sabe listar tudo o que o site coleta, inclusive o que ferramentas de terceiros coletam.",
          "A política tem link visível no rodapé e perto dos formulários.",
          "O link abre de verdade e o contato informado é respondido por alguém.",
          "O aviso de cookies, se houver, respeita a escolha de quem recusa.",
          "Um advogado revisou o texto, principalmente se você coleta dado sensível ou anuncia.",
        ],
      },
      {
        type: "p",
        html: "Vale tratar isso como parte do projeto desde o começo, junto com os outros itens do <a href=\"/blog/como-criar-um-site-para-empresa-passo-a-passo/\">guia de como criar um site para a sua empresa</a>. Seja em uma <a href=\"/criar-landing-page/\">landing page</a> ou em um <a href=\"/site-institucional/\">site institucional</a>, diga a quem vai construir quais formulários e ferramentas você quer usar. É essa lista que mostra o que a política precisa cobrir. E sempre que entrar uma ferramenta nova, revise o texto.",
      },
    ],
    faqs: [
      {
        q: "Todo site precisa de política de privacidade?",
        a: "Se o site coleta ou repassa dados pessoais, por formulário, cookies, analytics ou anúncios, o visitante precisa ser informado, e a política de privacidade é o lugar pra isso. Como quase todo site de empresa usa algum desses recursos, vale ter.",
      },
      {
        q: "Posso copiar a política de privacidade de outro site?",
        a: "Não é recomendável. A política descreve o que cada empresa coleta e faz com os dados. Use um modelo só como rascunho, ajuste ao que o seu site realmente faz e peça a revisão de um advogado.",
      },
      {
        q: "Aviso de cookies é obrigatório?",
        a: "Depende de quais cookies o site usa. Os necessários pro funcionamento são tratados de forma diferente dos de medição e anúncio. Quando o uso depende de consentimento, o aviso precisa permitir recusar. Confirme o seu caso com um advogado.",
      },
      {
        q: "Site só com botão de WhatsApp precisa se preocupar com a LGPD?",
        a: "Sim, porque você passa a receber nome e número de quem entra em contato. Vale conferir também se o site usa analytics ou pixel de anúncio, que coletam dados mesmo sem formulário.",
      },
    ],
  },
  {
    slug: "como-escrever-os-textos-do-site",
    titleTag: "Como Escrever os Textos do Site da Empresa",
    metaDescription:
      "Como escrever os textos do site da sua empresa: fale do cliente e não de você, monte a página Sobre, crie chamadas pra ação claras e fuja dos clichês.",
    h1: "Como escrever os textos do site da sua empresa",
    excerpt:
      "Falar do cliente em vez de falar de si, uma página Sobre que passa confiança, chamadas pra ação claras e os clichês que fazem o visitante ir embora.",
    keyword: "como escrever textos para site",
    category: "Conteúdo",
    date: "2026-11-25",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "O visual chama atenção, mas quem convence é o texto. É ele que diz ao visitante, em poucos segundos, se você resolve o problema dele e o que fazer em seguida. A boa notícia é que saber <strong>como escrever textos para site</strong> não exige talento de escritor. Exige trocar alguns hábitos, e é isso que este texto mostra. Ele aprofunda uma parte do <a href=\"/blog/como-criar-um-site-para-empresa-passo-a-passo/\">guia de como criar um site para a sua empresa</a>, a do material que você reúne antes de começar.",
      },
      { type: "h2", text: "Fale do cliente, não de você" },
      {
        type: "p",
        html: "O erro mais comum em site de pequena empresa é abrir falando da própria empresa: quando foi fundada, como é dedicada, como é a melhor. O visitante não chegou ali pra conhecer a sua história. Chegou com um problema e quer saber se você resolve. Então comece pelo que ele ganha. Em vez de \"somos uma empresa comprometida com a excelência\", diga o que você faz, pra quem e onde. Um teste simples: releia cada frase e veja se ela responde a uma pergunta que o cliente faria. Se não responde, corte ou reescreva.",
      },
      { type: "h2", text: "A primeira tela decide quase tudo" },
      {
        type: "p",
        html: "A parte de cima do site, que aparece antes de qualquer rolagem, precisa responder três coisas: o que você faz, pra quem ou em que região, e qual o próximo passo. Um título direto, uma frase de apoio e um botão. Se o visitante precisa rolar a página pra entender qual é o seu serviço, boa parte vai embora antes. Vale o mesmo em uma <a href=\"/criar-landing-page/\">landing page</a> ou na página inicial de um <a href=\"/site-institucional/\">site institucional</a>.",
      },
      { type: "h2", text: "Como escrever a página Sobre" },
      {
        type: "p",
        html: "A página Sobre é onde o visitante decide se confia em você. Ela não precisa ser longa, precisa ser verdadeira. Conte quem está por trás do negócio, como ele começou em poucas linhas, o que você faz diferente e por que isso importa pro cliente. Foto real de quem atende ajuda muito mais que imagem de banco. E só escreva o que você consegue sustentar: número de clientes, anos de experiência ou certificação entram só se forem fatos. Informação exagerada aparece na primeira conversa e derruba a confiança que o texto construiu.",
      },
      { type: "h2", text: "Chamada pra ação: diga o que fazer" },
      {
        type: "p",
        html: "Todo bloco importante do site deve terminar mostrando o próximo passo. Botão com \"Saiba mais\" ou \"Clique aqui\" não diz nada. Prefira verbos que descrevem a ação de verdade: \"Pedir orçamento no WhatsApp\", \"Agendar uma avaliação\", \"Ver os serviços\". Escolha uma ação principal e repita a mesma ao longo da página, em vez de espalhar cinco opções diferentes. Quando todo botão leva pro mesmo lugar, o visitante não precisa pensar.",
      },
      { type: "h2", text: "O que evitar" },
      {
        type: "ul",
        items: [
          "<strong>Clichês vazios.</strong> \"Empresa líder\", \"qualidade e excelência\", \"soluções inovadoras\". Todo concorrente diz o mesmo, então a frase não diferencia ninguém.",
          "<strong>Jargão técnico.</strong> Se o cliente não usa a palavra no dia a dia, troque por uma que ele usa. Escreva como você explicaria pessoalmente.",
          "<strong>Parágrafos enormes.</strong> No celular, um bloco de texto longo vira uma parede. Frases curtas e parágrafos de duas ou três linhas são lidos; o resto é pulado.",
          "<strong>Promessas que você não cumpre.</strong> \"Atendimento 24 horas\" ou \"o menor preço do Rio\" só entram se forem verdade todo dia.",
          "<strong>Texto copiado de outro site.</strong> Além de não representar o seu negócio, conteúdo duplicado não ajuda em nada a aparecer no Google.",
        ],
      },
      { type: "h2", text: "Frases curtas e palavras do seu cliente" },
      {
        type: "p",
        html: "Escreva os serviços com as palavras que o seu cliente digita no Google, não com o nome técnico que só quem é da área conhece. Isso ajuda a pessoa a se reconhecer no texto e também ajuda o site a ser encontrado. Depois de escrever, leia em voz alta. Se você tropeçou numa frase, o visitante também vai tropeçar. Divida, simplifique, corte o que sobra.",
      },
      { type: "h2", text: "Não sabe por onde começar?" },
      {
        type: "p",
        html: "Ninguém precisa entregar o texto pronto. O ponto de partida é a informação: o que você faz, pra quem, onde atende e o que te diferencia, e isso pode vir em tópicos ou até em áudio. A lista do que juntar antes está em <a href=\"/blog/o-que-preparar-antes-de-criar-um-site/\">o que preparar antes de criar o site</a>. Na EngeTech Reis, transformar essa informação em texto de site faz parte do projeto, e você aprova tudo antes de publicar. Se quiser entender como isso funciona, veja a página de <a href=\"/site-institucional/\">site institucional</a> ou chame no WhatsApp.",
      },
    ],
    faqs: [
      {
        q: "Como escrever textos para o site da minha empresa?",
        a: "Comece pelo que o cliente ganha, não pela história da empresa. Diga logo no início o que você faz, pra quem e onde, use frases curtas, as palavras que o cliente usa, e termine cada bloco com uma chamada pra ação clara.",
      },
      {
        q: "O que colocar na página Sobre do site?",
        a: "Quem está por trás do negócio, como ele começou em poucas linhas, o que você faz diferente e por que isso importa pro cliente. Foto real de quem atende ajuda, e só entram números e credenciais que forem fatos.",
      },
      {
        q: "O que é uma chamada pra ação no site?",
        a: "É o convite pro próximo passo, normalmente um botão, como \"Pedir orçamento no WhatsApp\" ou \"Agendar uma avaliação\". Ela deve descrever a ação de verdade e se repetir ao longo da página.",
      },
      {
        q: "Posso copiar textos de outros sites?",
        a: "Não vale a pena. O texto não representa o seu negócio, pode gerar problema de direito autoral e conteúdo duplicado não ajuda o site a aparecer no Google.",
      },
      {
        q: "Preciso escrever os textos sozinho?",
        a: "Não. Você precisa fornecer a informação sobre o negócio, em tópicos ou até por áudio. Quem constrói o site pode transformar isso em texto, e você revisa e aprova antes de publicar.",
      },
    ],
  },
  {
    slug: "o-que-preparar-antes-de-criar-um-site",
    titleTag: "O Que Preparar Antes de Criar um Site",
    metaDescription:
      "O que preparar antes de criar o site da sua empresa: logo, fotos, textos, serviços, contatos e referências. Veja o checklist e chegue pronto pro briefing.",
    h1: "O que preparar antes de criar o site da sua empresa",
    excerpt:
      "O checklist do que reunir antes de começar o site: logo, fotos, serviços, contatos e referências. Chegar com isso pronto encurta o projeto.",
    keyword: "o que preciso para criar um site",
    category: "Primeiros passos",
    date: "2026-11-18",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "Quase todo atraso na criação de um site tem a mesma origem: o projeto começa e só então alguém percebe que falta a logo em boa resolução, que ninguém tem foto decente do trabalho ou que a lista de serviços vive só na cabeça do dono. A parte técnica é rápida. O que demora é juntar o conteúdo. Por isso, a resposta mais útil pra quem pergunta <strong>o que preciso para criar um site</strong> é um checklist do que reunir antes de começar. Este texto detalha o <a href=\"/blog/como-criar-um-site-para-empresa-passo-a-passo/\">passo 4 do guia de como criar um site para a sua empresa</a>.",
      },
      { type: "h2", text: "Comece pelo objetivo, não pelo material" },
      {
        type: "p",
        html: "Antes de procurar arquivo, escreva numa frase o que o visitante deve fazer ao chegar no seu site: chamar no WhatsApp, pedir orçamento, agendar um horário. Tudo o que você vai reunir depois serve a essa frase. O que não ajuda a levar o visitante até essa ação, provavelmente não precisa entrar. Esse objetivo também ajuda a decidir o formato, entre uma <a href=\"/criar-landing-page/\">landing page</a> enxuta e um <a href=\"/site-institucional/\">site institucional</a> com várias páginas.",
      },
      { type: "h2", text: "O checklist do que reunir" },
      {
        type: "ul",
        items: [
          "<strong>Logo.</strong> De preferência em arquivo de imagem com fundo transparente ou em formato vetorial. Se você só tem a logo num print de rede social, avise logo no início, porque talvez seja preciso refazer.",
          "<strong>Cores e identidade visual.</strong> Se já existe um padrão (cores, fonte, material impresso), separe exemplos. Se não existe, tudo bem, mas diga se há alguma cor que você quer ou não quer ver.",
          "<strong>Fotos reais.</strong> Do seu trabalho, do espaço, dos produtos e da equipe, com autorização de quem aparece. Foto real passa mais confiança que imagem de banco, e vale mais uma foto boa do que dez ruins.",
          "<strong>Lista de serviços ou produtos.</strong> Com o nome de cada um e o que ele inclui. Se algum serviço é o que mais traz retorno, destaque.",
          "<strong>Quem você atende e onde.</strong> O tipo de cliente que você quer atrair e a região de atendimento. Isso orienta o texto inteiro.",
          "<strong>Diferenciais e história.</strong> O que você faz diferente e como o negócio começou, em poucas linhas e com fatos que você consegue sustentar.",
          "<strong>Dados de contato.</strong> Telefone, WhatsApp, e-mail, endereço, horário de atendimento e formas de pagamento, tudo conferido. Um número errado no site custa cliente.",
          "<strong>Referências.</strong> Dois ou três sites de que você gosta, de qualquer área, e o que te agrada em cada um. Ajuda mais do que descrever gosto em palavras.",
        ],
      },
      { type: "h2", text: "O que fazer se você ainda não tem tudo" },
      {
        type: "p",
        html: "Ninguém começa com tudo pronto, e tudo bem. O importante é saber o que falta antes do projeto andar. Se faltam fotos, combine um dia pra fotografar com o celular, com boa luz e o ambiente arrumado. Se faltam textos, não trave: descreva o negócio do seu jeito, por áudio mesmo, e transforme isso em texto depois, com as dicas de <a href=\"/blog/como-escrever-os-textos-do-site/\">como escrever os textos do site</a>. Se faltam informações como preço ou prazo, decida se vão aparecer no site ou se a conversa começa no WhatsApp. Uma coisa que não vale fazer é preencher a lacuna com suposição. Dado inventado no site vira problema com cliente depois.",
      },
      { type: "h2", text: "Os dois itens que costumam ser esquecidos" },
      {
        type: "p",
        html: "Além do conteúdo, tem duas decisões que travam o lançamento quando ficam pra última hora. A primeira é o endereço do site: vale ter em mente o nome do <a href=\"/blog/como-escolher-nome-de-dominio-do-site/\">domínio</a>, conferir se está livre e deixar o registro no seu CPF ou no CNPJ da empresa. A segunda é saber onde o site vai ficar guardado, o que passa pela <a href=\"/blog/hospedagem-de-site-o-que-e-e-como-escolher/\">hospedagem</a> e por quem acompanha a renovação. Resolver isso cedo evita descobrir, no dia de publicar, que o nome que você queria já tem dono.",
      },
      { type: "h2", text: "Por que o briefing acelera tudo" },
      {
        type: "p",
        html: "O briefing é um questionário que reúne essas informações numa ordem lógica: sobre o negócio, o público, os serviços, o contato, o que você já tem e o que você gosta. Com ele respondido, quem constrói o site para de perguntar aos poucos, no meio do projeto, e consegue trabalhar direto. É a etapa em que você mais influencia o prazo. O que muda o cronograma de cada tipo de projeto está em <a href=\"/blog/quanto-tempo-demora-construir-um-site/\">quanto tempo demora pra construir um site</a>, e eu não repito os números aqui. A regra geral vale: quanto mais completo o material, menos idas e vindas.",
      },
      {
        type: "p",
        html: "Se você quer ajuda pra organizar isso, a página de <a href=\"/site-institucional/\">site institucional</a> mostra como a EngeTech Reis conduz o projeto a partir do briefing. Também dá pra chamar no WhatsApp, contar o que você tem em mãos e descobrir o que ainda falta.",
      },
    ],
    faqs: [
      {
        q: "O que preciso ter pronto para criar um site?",
        a: "Logo, fotos reais, a lista de serviços ou produtos, dados de contato conferidos (telefone, WhatsApp, endereço, horário) e exemplos de sites de que você gosta. Também ajuda saber quem você quer atingir e qual ação o visitante deve fazer.",
      },
      {
        q: "Posso começar o site sem fotos e sem logo?",
        a: "Dá pra começar, mas avise logo no início. Fotos reais fazem diferença na confiança do visitante, e uma logo em baixa qualidade pode precisar ser refeita. Combinar uma sessão de fotos com o celular já resolve boa parte dos casos.",
      },
      {
        q: "Eu mesmo preciso escrever os textos do site?",
        a: "Você precisa fornecer a informação: o que faz, pra quem, onde atende e o que te diferencia. Isso pode ser em tópicos ou até em áudio. Transformar em texto de site fica com quem constrói, e você aprova antes de publicar.",
      },
      {
        q: "O que é briefing e por que ele importa?",
        a: "É o questionário que reúne as informações do seu negócio pra criação do site. Com ele respondido, o projeto anda sem interrupções, e é a etapa em que você mais ajuda a encurtar o prazo.",
      },
      {
        q: "Preciso ter o domínio antes de começar?",
        a: "Não é obrigatório, mas ajuda ter o nome escolhido e conferido. O importante é que o domínio fique registrado no seu CPF ou no CNPJ da empresa, e não no nome de quem faz o site.",
      },
    ],
  },
  {
    slug: "hospedagem-de-site-o-que-e-e-como-escolher",
    titleTag: "Hospedagem de Site: o que é e Como Escolher",
    metaDescription:
      "Hospedagem de site: entenda o que é, como funciona, compartilhada ou VPS e o que olhar antes de contratar a da sua empresa, do suporte à renovação.",
    h1: "Hospedagem de site: o que é e como escolher a da sua empresa",
    excerpt:
      "O que é hospedagem de site, qual tipo faz sentido pra um negócio local e os pontos que pesam de verdade na escolha, além do preço da primeira fatura.",
    keyword: "hospedagem de site",
    category: "Primeiros passos",
    date: "2026-11-11",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "Quem vai colocar o primeiro site no ar ouve falar de domínio e de hospedagem como se fossem a mesma coisa. Não são. O domínio é o endereço, o <em>seunegocio.com.br</em>. A <strong>hospedagem de site</strong> é o lugar onde os arquivos ficam guardados e de onde eles são entregues pra quem digita esse endereço. Sem hospedagem, o domínio aponta pro nada. Neste texto eu explico o que ela é, quais tipos existem e o que olhar na hora de escolher, sem entrar em detalhe técnico que não muda a sua decisão.",
      },
      { type: "h2", text: "O que é hospedagem de site e como funciona" },
      {
        type: "p",
        html: "Pense na hospedagem como o aluguel de um espaço num computador que fica ligado o tempo todo, conectado à internet, num centro de dados. É ali que ficam as páginas, as imagens e os textos do seu site. Quando alguém abre o seu endereço no celular, é esse computador que responde e manda a página. Por isso a hospedagem é paga de forma recorrente, mensal ou anual, e por isso também ela precisa estar em dia pro site continuar abrindo.",
      },
      {
        type: "p",
        html: "Se você ainda não escolheu o endereço, vale começar por ele. Os critérios estão em <a href=\"/blog/como-escolher-nome-de-dominio-do-site/\">como escolher o nome do domínio</a>.",
      },
      { type: "h2", text: "Compartilhada ou VPS: qual faz sentido pra você" },
      {
        type: "p",
        html: "Existem vários tipos de hospedagem, mas pra um pequeno negócio a decisão quase sempre fica entre dois:",
      },
      {
        type: "ul",
        items: [
          "<strong>Hospedagem compartilhada.</strong> Vários sites dividem o mesmo servidor e os custos. É a opção mais simples e mais em conta, e dá conta tranquilamente de um site institucional ou de uma landing page de negócio local.",
          "<strong>VPS (servidor virtual privado).</strong> Uma fatia reservada de um servidor, só pro seu site. Tem mais desempenho e mais controle, mas exige alguém que saiba configurar e manter. Faz sentido pra sistemas maiores, lojas com muito movimento ou sites com muito acesso simultâneo.",
        ],
      },
      {
        type: "p",
        html: "Pra maioria dos negócios locais, contratar VPS é pagar por uma capacidade que nunca vai ser usada. O que derruba um site pequeno não costuma ser falta de potência, e sim fatura atrasada ou renovação esquecida.",
      },
      { type: "h2", text: "O que olhar antes de contratar" },
      {
        type: "p",
        html: "Na página de venda, todo plano parece igual. Estes são os pontos que fazem diferença depois que o site está no ar:",
      },
      {
        type: "ul",
        items: [
          "<strong>Velocidade.</strong> Site lento perde visitante, principalmente no celular. Prefira provedores com servidor no Brasil ou com boa estrutura de entrega pra quem acessa daqui.",
          "<strong>Suporte em português.</strong> Quando o site cair numa sexta à noite, você vai querer falar com alguém que entende o problema, no seu idioma e com resposta rápida.",
          "<strong>Backup.</strong> Pergunte se o provedor faz cópia de segurança automática, com que frequência e se dá pra restaurar sem custo extra.",
          "<strong>Certificado SSL incluso.</strong> É o que faz o site abrir com https e cadeado. Muitas hospedagens já oferecem sem custo. O porquê disso importar está em <a href=\"/blog/site-nao-seguro-certificado-ssl-https/\">site não seguro e certificado SSL</a>.",
          "<strong>Preço da renovação.</strong> É comum o primeiro ano vir com desconto grande e a renovação sair bem mais cara. Compare o valor do segundo ano, não só o do primeiro.",
          "<strong>Em nome de quem fica a conta.</strong> O ideal é a hospedagem estar no seu CPF ou no CNPJ da empresa, com acesso seu ao painel, mesmo que outra pessoa cuide do site.",
        ],
      },
      { type: "h2", text: "Os erros que mais tiram site do ar" },
      {
        type: "p",
        html: "Na prática, quase todo problema com hospedagem de negócio pequeno vem de três situações: o cartão cadastrado venceu e a fatura não foi paga, a conta está no nome de um fornecedor que sumiu, ou ninguém acompanha os avisos do provedor. Nenhuma delas é técnica. Quando acontece, o site para de abrir sem aviso nenhum pro visitante. Se isso já aconteceu com você, o passo a passo do que fazer na hora está em <a href=\"/blog/site-fora-do-ar-causas-comuns/\">site fora do ar: causas comuns</a>.",
      },
      { type: "h2", text: "Hospedagem não é coisa que se contrata e esquece" },
      {
        type: "p",
        html: "Contratar a hospedagem é o começo. Depois alguém precisa acompanhar a renovação, conferir o backup, ficar de olho no certificado e agir rápido se o provedor tiver instabilidade. Esse acompanhamento faz parte do que eu explico em <a href=\"/blog/por-que-site-precisa-de-manutencao/\">por que um site precisa de manutenção</a>, e é o que evita a surpresa de descobrir pelo cliente que o site não abre.",
      },
      {
        type: "p",
        html: "A hospedagem é o terceiro passo do guia de <a href=\"/blog/como-criar-um-site-para-empresa-passo-a-passo/\">como criar um site para a sua empresa</a>. Em um projeto de <a href=\"/site-institucional/\">site institucional</a> com a EngeTech Reis, a hospedagem entra no plano de manutenção, então você não precisa escolher provedor nem lembrar de renovação. Se quiser entender o que faz sentido pro seu caso, chama no WhatsApp.",
      },
    ],
    faqs: [
      {
        q: "O que é hospedagem de site?",
        a: "É o serviço que guarda os arquivos do site em um servidor ligado o tempo todo à internet e entrega as páginas pra quem acessa o endereço. Sem hospedagem ativa, o site não abre.",
      },
      {
        q: "Qual a diferença entre domínio e hospedagem?",
        a: "O domínio é o endereço do site, como seunegocio.com.br. A hospedagem é o lugar onde os arquivos ficam guardados. Os dois são contratados e renovados separadamente, e o site só funciona com os dois em dia.",
      },
      {
        q: "Hospedagem compartilhada serve pra minha empresa?",
        a: "Pra maioria dos negócios locais, sim. Um site institucional ou uma landing page funciona bem em uma hospedagem compartilhada de boa reputação. VPS faz mais sentido para sistemas maiores ou sites com muito acesso simultâneo.",
      },
      {
        q: "O que olhar na hora de escolher uma hospedagem?",
        a: "Velocidade, suporte em português, backup automático, certificado SSL incluso, preço da renovação (não só do primeiro ano) e se a conta fica no seu CPF ou CNPJ, com acesso seu ao painel.",
      },
      {
        q: "O que acontece se a hospedagem vencer?",
        a: "Depois de um prazo de atraso, o provedor costuma suspender a conta e o site para de abrir. Dependendo do tempo, os arquivos podem até ser apagados, por isso vale manter a renovação em dia e ter backup.",
      },
    ],
  },
  {
    slug: "site-nao-seguro-certificado-ssl-https",
    titleTag: "Site Não Seguro: o que é Certificado SSL",
    metaDescription:
      "Site não seguro no navegador? Entenda o que é o certificado SSL, o cadeado e o https, por que o aviso aparece e o que perguntar ao fornecedor do seu site.",
    h1: "Site \"não seguro\": o que é o certificado SSL e por que você precisa dele",
    excerpt:
      "O navegador avisou que o site não é seguro? Entenda o que é o certificado SSL, o que muda com o https e o que perguntar a quem cuida do seu site.",
    keyword: "site não seguro certificado ssl",
    category: "Primeiros passos",
    date: "2026-11-04",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "Você abre o site da sua empresa e, em vez da página, aparece uma tela de aviso dizendo que a conexão não é segura. Ou então o endereço vem com um \"Não seguro\" ao lado. Quem recebe esse aviso, na maioria das vezes, fecha a aba e não volta. A boa notícia é que o problema quase sempre tem nome e solução: o <strong>certificado SSL</strong>.",
      },
      { type: "h2", text: "O que é o certificado SSL" },
      {
        type: "p",
        html: "O certificado SSL é um arquivo instalado na hospedagem que faz duas coisas. Primeiro, comprova que o site é mesmo o que diz ser. Segundo, <strong>criptografa a conversa</strong> entre o visitante e o site, pra que o que for digitado ali (nome, telefone, e-mail em um formulário) não possa ser lido por terceiros no caminho. Quando ele está instalado e em dia, o endereço do site começa com <strong>https</strong> e o navegador mostra um cadeado.",
      },
      {
        type: "p",
        html: "Sem o certificado, o endereço fica só com <em>http</em>, sem o \"s\" de seguro, e o navegador passa a avisar o visitante. Isso vale pra qualquer site, até o de um negócio pequeno que só mostra serviços e telefone. O aviso aparece porque o navegador não consegue garantir nada sobre a conexão, não porque o seu site tenha sido invadido.",
      },
      { type: "h2", text: "Por que aparece o aviso de \"não seguro\"" },
      {
        type: "p",
        html: "Existem poucos motivos, e vale saber qual é o seu:",
      },
      {
        type: "ul",
        items: [
          "<strong>O site nunca teve certificado.</strong> Foi publicado só em http e ninguém instalou o SSL.",
          "<strong>O certificado venceu.</strong> Ele tem prazo de validade, e se a renovação falha, o aviso aparece de uma hora pra outra, mesmo num site que estava tudo certo.",
          "<strong>Ele está instalado, mas a página mistura http e https.</strong> Acontece quando uma imagem ou um arquivo ainda é carregado pelo endereço antigo. O cadeado fica incompleto ou some.",
          "<strong>O certificado não cobre o endereço que a pessoa digitou.</strong> Por exemplo, funciona com <em>www</em> e dá erro sem o <em>www</em>, ou o contrário.",
        ],
      },
      {
        type: "p",
        html: "O segundo caso é o mais traiçoeiro, porque ninguém avisa. O site fica com a tela de alerta por dias até alguém reparar, e é uma das causas que aparecem em <a href=\"/blog/site-fora-do-ar-causas-comuns/\">site fora do ar</a>, onde explico o que fazer na hora quando isso acontece.",
      },
      { type: "h2", text: "Isso afeta mesmo o meu negócio?" },
      {
        type: "p",
        html: "Afeta de duas formas. A primeira é a confiança: o visitante que vê um alerta vermelho antes de ler qualquer coisa tende a achar que o negócio é descuidado, ou pior, que é golpe. A segunda é o Google. O https é um dos sinais que ele considera, e navegadores como o Chrome avisam o usuário quando o site não tem. Não é o fator que faz uma empresa chegar ao topo da busca, mas ficar sem ele é um peso desnecessário. Se o seu site é recente e ainda não aparece na busca, o motivo costuma ser outro, e está em <a href=\"/blog/site-novo-nao-aparece-no-google-quanto-tempo/\">site novo não aparece no Google</a>.",
      },
      { type: "h2", text: "Como conferir se o seu site está seguro" },
      {
        type: "ul",
        items: [
          "Abra o site em uma aba nova e olhe o início do endereço. Tem que começar com <strong>https://</strong> e mostrar o cadeado ou o ícone de conexão segura.",
          "Teste com e sem <em>www</em>, e abra também a versão em http. Ela deve redirecionar sozinha pra versão com https.",
          "Clique no cadeado e veja a data de validade do certificado. Anote o vencimento.",
          "Abra o site no celular e em outro navegador. Se aparecer alerta em algum deles, avise quem cuida do site.",
        ],
      },
      { type: "h2", text: "O que perguntar ao fornecedor do site" },
      {
        type: "p",
        html: "Você não precisa entender a parte técnica pra cobrar o essencial. Quatro perguntas resolvem:",
      },
      {
        type: "ul",
        items: [
          "O site vai ao ar já com https em todas as páginas?",
          "O certificado é renovado automaticamente? Quem acompanha o vencimento?",
          "Se vencer ou der erro, quanto tempo leva pra corrigir, e quem me avisa?",
          "O certificado está incluído no valor da hospedagem ou da manutenção, ou é um custo separado?",
        ],
      },
      {
        type: "p",
        html: "Hoje muitas hospedagens oferecem certificado sem custo adicional, com renovação automática. Mesmo assim, a renovação automática pode falhar, e é por isso que alguém precisa olhar. Esse tipo de cuidado entra no que explico em <a href=\"/blog/por-que-site-precisa-de-manutencao/\">por que um site precisa de manutenção</a>.",
      },
      { type: "h2", text: "Faz parte de um site bem feito" },
      {
        type: "p",
        html: "O https é um dos itens que deveriam estar prontos antes de o site ir ao ar, como mostra o passo de revisão do guia de <a href=\"/blog/como-criar-um-site-para-empresa-passo-a-passo/\">como criar um site para a sua empresa</a>. Em um projeto de <a href=\"/site-institucional/\">site institucional</a>, vale deixar combinado desde o início como o certificado é instalado e quem acompanha a renovação. Se o seu site está mostrando aviso agora, chama no WhatsApp que eu ajudo a entender de onde vem.",
      },
    ],
    faqs: [
      {
        q: "O que é certificado SSL?",
        a: "É um arquivo instalado na hospedagem que comprova a identidade do site e criptografa a comunicação entre o visitante e a página. Com ele ativo, o endereço começa com https e o navegador mostra um cadeado.",
      },
      {
        q: "Por que meu site aparece como \"não seguro\"?",
        a: "As causas mais comuns são certificado nunca instalado, certificado vencido, página que mistura conteúdo em http e https, ou certificado que não cobre o endereço digitado, como a versão sem www.",
      },
      {
        q: "Site \"não seguro\" quer dizer que foi invadido?",
        a: "Não necessariamente. O aviso indica que o navegador não consegue garantir a segurança da conexão, normalmente por causa do certificado. Isso é diferente de o site ter sido invadido.",
      },
      {
        q: "Preciso de SSL mesmo se meu site só mostra serviços e telefone?",
        a: "Sim. O aviso do navegador aparece em qualquer site sem certificado, e ele afasta o visitante antes de ele ler qualquer coisa. Além disso, o https é um sinal considerado pelo Google.",
      },
      {
        q: "O certificado SSL vence?",
        a: "Vence. Ele tem prazo de validade e precisa ser renovado. Em muitas hospedagens a renovação é automática, mas pode falhar, então é importante alguém acompanhar a validade.",
      },
    ],
  },
  {
    slug: "site-novo-nao-aparece-no-google-quanto-tempo",
    titleTag: "Site Não Aparece no Google: Quanto Demora",
    metaDescription:
      "Seu site não aparece no Google? Se ele é novo, veja quanto tempo a indexação leva, como usar o Search Console e o sitemap e o que conferir se demorar.",
    h1: "Meu site não aparece no Google: se ele é novo, quanto tempo leva e o que fazer",
    excerpt:
      "Acabou de colocar o site no ar e ele não aparece na busca? Quanto tempo o Google costuma levar pra encontrar uma página nova e o que você pode fazer pra ajudar.",
    keyword: "site novo não aparece no google",
    category: "Primeiros passos",
    date: "2026-10-28",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "O site ficou pronto, foi publicado, você digitou o nome do negócio no Google e nada. Calma, na maioria das vezes isso é normal. Este texto é sobre o <strong>site recém-publicado</strong>, que ainda está esperando o Google descobrir que ele existe. Se o seu site já tem meses no ar e a empresa continua sumida da busca, o problema é outro, e o diagnóstico está em <a href=\"/blog/por-que-meu-negocio-nao-aparece-no-google/\">por que minha empresa não aparece no Google</a>.",
      },
      { type: "h2", text: "Por que o site novo não aparece de imediato" },
      {
        type: "p",
        html: "O Google não fica sabendo na hora que um site foi publicado. Ele usa robôs que percorrem a internet seguindo links, e só depois de visitar e ler uma página ele decide se vai guardá-la no seu índice, que é a lista de onde saem os resultados da busca. Esse processo se chama <strong>indexação</strong>. Enquanto a página não está indexada, ela não aparece pra ninguém, nem pra quem digita o nome exato da empresa.",
      },
      {
        type: "p",
        html: "Um site novo tem uma desvantagem: quase ninguém aponta pra ele ainda. Sem links levando até lá, o robô demora mais pra chegar. É por isso que dá pra ajudar bastante avisando o Google diretamente, como explico mais abaixo.",
      },
      { type: "h2", text: "Quanto tempo leva pra aparecer" },
      {
        type: "p",
        html: "Não existe prazo garantido, e o próprio Google não promete um. Na prática, um site novo costuma ser indexado <strong>entre alguns dias e algumas semanas</strong>. Quando o site é cadastrado no Search Console e o sitemap é enviado, a tendência é ficar no lado mais curto dessa faixa. Sites sem nenhum cadastro e sem nenhum link apontando pra eles podem demorar mais.",
      },
      {
        type: "quote",
        text: "Aparecer no Google acontece em duas etapas: primeiro ser indexado, depois ganhar posição. A primeira leva dias ou semanas. A segunda é trabalho contínuo.",
      },
      {
        type: "p",
        html: "Vale separar as duas coisas. Estar indexado significa que o site existe pro Google e aparece quando alguém busca o nome da marca. Aparecer bem pra quem busca o serviço, tipo \"reforma de apartamento na Barra\", depende de concorrência, conteúdo e reputação, e isso leva mais tempo. O teste certo nos primeiros dias é pesquisar pelo nome do negócio, não pelo serviço.",
      },
      { type: "h2", text: "Como saber se o Google já encontrou o seu site" },
      {
        type: "p",
        html: "Pesquise no Google por <strong>site:</strong> seguido do seu domínio, sem espaço, por exemplo <em>site:seunegocio.com.br</em>. Se aparecer alguma página, o Google já indexou pelo menos parte do site. Se não aparecer nada, ele ainda não chegou lá. O Search Console mostra isso com mais detalhe, página por página.",
      },
      { type: "h2", text: "O que fazer pra acelerar" },
      {
        type: "p",
        html: "Não dá pra forçar o Google, mas dá pra facilitar o caminho dele. Estes são os passos que fazem diferença:",
      },
      {
        type: "ul",
        items: [
          "<strong>Cadastre o site no Google Search Console.</strong> É gratuito e é o canal oficial entre o seu site e o Google. Você adiciona o domínio e confirma que é o dono, normalmente com um registro no domínio ou uma etiqueta no código do site, que quem fez o site consegue colocar.",
          "<strong>Envie o sitemap.</strong> O sitemap é um arquivo, quase sempre no endereço <em>seunegocio.com.br/sitemap.xml</em>, com a lista de todas as páginas do site. Enviar esse endereço no Search Console entrega o mapa pronto pro robô.",
          "<strong>Peça a indexação da página principal.</strong> No Search Console existe a ferramenta de inspeção de URL: você cola o endereço da página e clica em solicitar indexação. Vale fazer pra página inicial e pras páginas de serviço mais importantes.",
          "<strong>Coloque o link do site onde o seu cliente já está.</strong> No <a href=\"/blog/google-meu-negocio-guia-completo/\">Perfil da Empresa no Google</a>, na bio do Instagram, na assinatura do e-mail. Além de levar visitas, esses links ajudam o robô a chegar até o site.",
        ],
      },
      { type: "h2", text: "Passou de um mês e nada? Confira isto" },
      {
        type: "p",
        html: "Se depois de algumas semanas, com o Search Console configurado, o site ainda não aparece nem pelo nome, alguma coisa pode estar bloqueando. Os culpados mais comuns são:",
      },
      {
        type: "ul",
        items: [
          "<strong>Bloqueio esquecido.</strong> Muitos sites são construídos com uma opção que pede pro Google não indexar, pra ninguém ver a obra pela metade. Se ninguém desliga essa opção na publicação, o site fica invisível. O relatório de páginas do Search Console avisa quando isso acontece.",
          "<strong>Arquivo robots.txt barrando o robô.</strong> É um arquivo de instruções pros buscadores, e uma linha errada nele pode impedir a leitura do site inteiro.",
          "<strong>Site fora do ar ou lento demais.</strong> Se o robô tenta visitar e a página não abre, ele vai embora. As causas mais comuns estão em <a href=\"/blog/site-fora-do-ar-causas-comuns/\">site fora do ar</a>.",
          "<strong>Página com pouco conteúdo.</strong> Uma página quase vazia, só com logo e telefone, pode ser lida e mesmo assim não ser considerada útil o bastante pra entrar no índice.",
        ],
      },
      {
        type: "p",
        html: "Esses pontos são técnicos, mas a pergunta pro seu fornecedor é simples: o site foi cadastrado no Search Console, o sitemap foi enviado e tem algum aviso no relatório de páginas? Quem fez o site deveria saber responder.",
      },
      { type: "h2", text: "Isso faz parte de criar o site" },
      {
        type: "p",
        html: "Publicar e avisar o Google é o último passo do guia de <a href=\"/blog/como-criar-um-site-para-empresa-passo-a-passo/\">como criar um site para a sua empresa</a>, e não deveria ficar por conta do dono do negócio descobrir depois. Nos projetos de <a href=\"/site-institucional/\">site institucional</a> e de <a href=\"/criar-landing-page/\">landing page</a> da EngeTech Reis, o site já nasce com sitemap e com a base técnica de SEO pensada pra indexação, desde a primeira versão. Se o seu site está no ar e você não sabe se isso foi feito, chama no WhatsApp que eu te ajudo a conferir.",
      },
    ],
    faqs: [
      {
        q: "Quanto tempo um site novo leva pra aparecer no Google?",
        a: "Não há prazo garantido, mas um site novo costuma ser indexado entre alguns dias e algumas semanas. Cadastrar o site no Google Search Console e enviar o sitemap ajuda a encurtar esse tempo.",
      },
      {
        q: "Por que meu site novo não aparece nem quando busco o nome da empresa?",
        a: "Provavelmente o Google ainda não indexou o site. Pesquise por site: seguido do seu domínio pra conferir. Se passou mais de um mês com o Search Console configurado, verifique se não ficou ativa alguma opção que bloqueia a indexação.",
      },
      {
        q: "Como peço pro Google indexar meu site?",
        a: "Cadastre o domínio no Google Search Console, envie o endereço do sitemap e use a ferramenta de inspeção de URL pra solicitar a indexação da página inicial e das páginas principais.",
      },
      {
        q: "O que é sitemap?",
        a: "É um arquivo com a lista das páginas do site, normalmente em seudominio.com.br/sitemap.xml. Ele ajuda o Google a descobrir todas as páginas sem depender só de links.",
      },
      {
        q: "Site indexado já aparece na primeira página do Google?",
        a: "Não necessariamente. Indexado quer dizer que o Google conhece o site e o mostra quando alguém busca o nome da marca. Aparecer bem pra quem busca o serviço depende de conteúdo, concorrência e reputação, e leva mais tempo.",
      },
    ],
  },
  {
    slug: "como-escolher-nome-de-dominio-do-site",
    titleTag: "Como Escolher o Nome do Domínio do Site",
    metaDescription:
      "Como escolher o nome do domínio do seu site: marca curta, sem hífen nem número, .com.br ou .com, e por que registrar no seu CPF ou CNPJ, não do fornecedor.",
    h1: "Como escolher o nome de domínio do seu site (.com.br ou .com)",
    excerpt:
      "O endereço do site é o que o cliente digita, fala e guarda. Como escolher um nome que funcione, qual terminação usar e em nome de quem registrar.",
    keyword: "como escolher o nome do domínio",
    category: "Primeiros passos",
    date: "2026-10-21",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "O domínio é o endereço do seu site, aquele <em>seunegocio.com.br</em> que vai no cartão, na bio do Instagram, no adesivo do carro e na boca de quem indica você. É uma decisão pequena que acompanha o negócio por muitos anos, então vale gastar meia hora pensando nela. Ela é o segundo passo do guia de <a href=\"/blog/como-criar-um-site-para-empresa-passo-a-passo/\">como criar um site para a sua empresa</a>, e aqui eu detalho o que olhar na hora de escolher.",
      },
      { type: "h2", text: "Comece pelo nome da sua marca" },
      {
        type: "p",
        html: "Na grande maioria dos casos, o melhor domínio é simplesmente o nome do negócio. É o que o cliente já conhece, é o que ele vai tentar digitar quando lembrar de você e é o que aparece no seu Perfil da Empresa no Google. Inventar um endereço diferente da marca, só porque soa bonito, cria duas identidades pra pessoa lembrar.",
      },
      {
        type: "p",
        html: "Se o nome exato já estiver ocupado, dá pra acrescentar uma palavra que ajude a situar, como o serviço ou a cidade. Uma clínica pode acrescentar o tipo de atendimento, uma empresa de reformas pode acrescentar \"rio\" ou o bairro. O importante é que o resultado continue soando como a sua marca, e não como um endereço genérico.",
      },
      { type: "h2", text: "Curto, fácil de falar e sem ambiguidade" },
      {
        type: "p",
        html: "Faça o teste do telefone: fale o endereço em voz alta pra alguém anotar. Se você precisar soletrar, explicar onde tem tracinho ou avisar que o número é escrito com algarismo, o domínio vai perder visitas. Algumas regras práticas:",
      },
      {
        type: "ul",
        items: [
          "<strong>Quanto mais curto, melhor</strong>, desde que continue reconhecível. Abreviação que só você entende não ajuda.",
          "<strong>Evite hífen.</strong> Quase ninguém lembra de digitar o tracinho, e a visita cai no site de outra pessoa ou em lugar nenhum.",
          "<strong>Evite número.</strong> \"Dois\" ou \"2\"? A dúvida já é motivo de erro.",
          "<strong>Cuidado com letras dobradas e palavras que se confundem</strong> quando juntas. Leia o endereço inteiro sem espaços e veja se não forma outra palavra sem querer.",
          "<strong>Acentos e cedilha ficam de fora.</strong> Use a grafia sem acento, que é a que as pessoas digitam.",
        ],
      },
      { type: "h2", text: ".com.br ou .com: qual escolher?" },
      {
        type: "p",
        html: "Pra um negócio que atende no Brasil, e principalmente pra quem atende numa cidade como o Rio, o <strong>.com.br</strong> costuma ser a escolha mais natural. Ele deixa claro que a empresa é brasileira, é o que o público daqui espera e, por exigir CPF ou CNPJ no registro, passa um pouco mais de seriedade. O <strong>.com</strong> faz mais sentido quando a marca tem pretensão de atender fora do país ou quando o nome em .com.br já está ocupado e o .com está livre.",
      },
      {
        type: "p",
        html: "Se o orçamento permitir, vale registrar as duas terminações e fazer uma apontar pra outra. Assim ninguém registra a versão que sobrou e você não perde quem digitou o final errado. Terminações mais novas e exóticas existem, mas pra pequeno negócio local elas costumam mais confundir do que ajudar.",
      },
      { type: "h2", text: "Confira se o nome está livre no Registro.br" },
      {
        type: "p",
        html: "Os domínios .com.br são administrados pelo Registro.br, e o próprio site deles tem uma busca gratuita onde você digita o nome e vê na hora se está disponível. Já o .com é registrado em empresas internacionais ou em provedores de hospedagem, que também mostram a disponibilidade. Antes de bater o martelo, pesquise também o nome no Google e no Instagram: se outro negócio do mesmo ramo já usa algo muito parecido, é melhor saber agora do que depois de imprimir o cartão.",
      },
      { type: "h2", text: "Registre no seu nome, nunca no do fornecedor" },
      {
        type: "p",
        html: "Este é o ponto mais importante do texto. O domínio precisa ser registrado no <strong>seu CPF ou no CNPJ da sua empresa</strong>, com um e-mail que você acessa. Quando quem faz o site registra o domínio no nome dele, o endereço que seus clientes conhecem passa a pertencer a outra pessoa. Se a relação acabar mal, ou se o fornecedor simplesmente sumir, recuperar esse endereço pode virar uma dor de cabeça longa.",
      },
      {
        type: "quote",
        text: "Pode deixar o fornecedor configurar tudo, mas o titular do domínio tem que ser você. Pergunte isso antes de fechar qualquer projeto.",
      },
      {
        type: "p",
        html: "Se o domínio já foi registrado por outra pessoa, não precisa entrar em pânico: no Registro.br existe o processo de transferência de titularidade, que é feito com a concordância do titular atual. Quanto antes você resolver, mais fácil.",
      },
      { type: "h2", text: "Domínio tem renovação" },
      {
        type: "p",
        html: "Registrar não é comprar pra sempre. O domínio tem validade, normalmente renovada a cada ano, e se ninguém renovar a tempo o site sai do ar e o nome pode até ficar disponível pra outra pessoa. Por isso vale deixar a renovação automática ligada e manter o e-mail de cadastro atualizado, que é pra onde chegam os avisos. Esse cuidado faz parte da <a href=\"/blog/por-que-site-precisa-de-manutencao/\">manutenção que todo site pede</a>, e domínio vencido é uma das causas mais comuns de <a href=\"/blog/site-fora-do-ar-causas-comuns/\">site fora do ar</a>.",
      },
      { type: "h2", text: "Domínio escolhido, e agora?" },
      {
        type: "p",
        html: "Com o endereço garantido, os próximos passos são a hospedagem e o material do site, que estão no <a href=\"/blog/como-criar-um-site-para-empresa-passo-a-passo/\">passo a passo de como criar um site para empresa</a>. Se você quer que alguém cuide disso junto com você, a página de <a href=\"/site-institucional/\">site institucional</a> mostra como a EngeTech Reis conduz o projeto, sempre com o domínio no nome do cliente. Se preferir, chama no WhatsApp e me conta o nome que você tem em mente.",
      },
    ],
    faqs: [
      {
        q: "Como escolher o nome do domínio do site?",
        a: "Use o nome da sua marca, de preferência curto, sem hífen, sem número e sem acento. Fale em voz alta pra alguém anotar: se precisar soletrar, ainda dá pra simplificar. Depois confira a disponibilidade e registre no seu CPF ou CNPJ.",
      },
      {
        q: "É melhor .com.br ou .com?",
        a: "Pra negócio que atende no Brasil, o .com.br costuma ser a escolha mais natural, porque é o que o público daqui espera. O .com faz sentido pra quem quer atender fora do país ou quando só ele está livre. Se der, registre os dois e faça um apontar pro outro.",
      },
      {
        q: "Onde vejo se um domínio está disponível?",
        a: "Para .com.br, na busca gratuita do Registro.br. Para .com, nos registradores internacionais ou no seu provedor de hospedagem, que mostram a disponibilidade na hora.",
      },
      {
        q: "O domínio pode ficar no nome de quem faz o site?",
        a: "Não é recomendado. O domínio deve ser registrado no seu CPF ou no CNPJ da empresa, com um e-mail que você controla. Assim você pode trocar de fornecedor sem perder o endereço que seus clientes conhecem.",
      },
      {
        q: "O domínio precisa ser renovado?",
        a: "Sim. Ele tem validade e precisa ser renovado periodicamente, normalmente todo ano. Deixar a renovação automática ligada e o e-mail de cadastro atualizado evita que o site saia do ar por esquecimento.",
      },
    ],
  },
  {
    slug: "como-criar-um-site-para-empresa-passo-a-passo",
    titleTag: "Como Criar um Site para Empresa: 7 Passos",
    metaDescription:
      "Como criar um site para a sua empresa, passo a passo: objetivo, domínio, hospedagem, material, quem faz, publicação e como medir se está funcionando.",
    h1: "Como criar um site para a sua empresa: passo a passo de quem contrata",
    excerpt:
      "Do objetivo até o site no ar, os sete passos pra criar o site da sua empresa sem se perder, e onde cada decisão pesa mais.",
    keyword: "como criar um site para empresa",
    category: "Primeiros passos",
    date: "2026-10-14",
    readingTime: "8 min",
    body: [
      {
        type: "p",
        html: "Criar um site parece um projeto grande até você separar em etapas. São sete passos, na mesma ordem em que as decisões aparecem, e a maioria deles não exige conhecimento técnico, só clareza sobre o que o seu negócio precisa. Este guia é escrito pra quem vai contratar ou acompanhar de perto a criação do site, e serve de mapa: em cada passo você vê o que decidir e o que perguntar. Quando um tema já tem um texto mais detalhado aqui no blog, o link está no passo.",
      },
      { type: "h2", text: "Passo 1: defina o que o site precisa fazer" },
      {
        type: "p",
        html: "Antes de pensar em cor ou layout, responda: o que alguém deve fazer depois de chegar no seu site? Pedir um orçamento, chamar no WhatsApp, agendar um horário, entender o que você oferece? Um site sem um objetivo claro vira um cartão de visita bonito que não gera conversa. Esse objetivo também decide o formato. Se a meta é uma única ação, uma <a href=\"/criar-landing-page/\">landing page</a> costuma bastar. Se você tem vários serviços e precisa de profundidade, o caminho é um <a href=\"/site-institucional/\">site institucional</a>. A diferença está explicada em <a href=\"/blog/landing-page-ou-site-institucional/\">landing page ou site institucional</a>.",
      },
      { type: "h2", text: "Passo 2: escolha e registre o domínio" },
      {
        type: "p",
        html: "O domínio é o endereço do site, o <em>seunegocio.com.br</em>. O mais seguro é usar o nome da própria marca, curto e fácil de falar em voz alta, e conferir a disponibilidade no Registro.br. O ponto de atenção é o titular: o domínio deve ser registrado no seu CPF ou no CNPJ da empresa, e não no nome de quem faz o site. Assim, se um dia você trocar de fornecedor, o endereço continua seu. Os critérios pra decidir o nome e a terminação estão em <a href=\"/blog/como-escolher-nome-de-dominio-do-site/\">como escolher o nome do domínio</a>.",
      },
      { type: "h2", text: "Passo 3: tenha uma hospedagem" },
      {
        type: "p",
        html: "Hospedagem é o lugar onde os arquivos do site ficam guardados pra que ele abra a qualquer hora. Pra um negócio local, uma hospedagem compartilhada de boa reputação costuma dar conta. O que importa na escolha é estabilidade, suporte em português e saber quem paga a renovação e em nome de quem a conta está. O que comparar entre os planos está em <a href=\"/blog/hospedagem-de-site-o-que-e-e-como-escolher/\">hospedagem de site: o que é e como escolher</a>. Hospedagem e domínio vencidos são causas clássicas de <a href=\"/blog/site-fora-do-ar-causas-comuns/\">site fora do ar</a>.",
      },
      { type: "h2", text: "Passo 4: junte o material antes de começar" },
      {
        type: "p",
        html: "O que mais atrasa um projeto não é a parte técnica, é o conteúdo que ainda não existe. Antes de começar, reúna:",
      },
      {
        type: "ul",
        items: [
          "<strong>Logo e identidade visual</strong>, se já existirem.",
          "<strong>Fotos reais</strong> do seu trabalho, do espaço e da equipe, com autorização de quem aparece.",
          "<strong>Lista exata de serviços ou produtos</strong>, com o que cada um inclui.",
          "<strong>Dados de contato</strong>: telefone, WhatsApp, endereço e horário de atendimento.",
          "<strong>Exemplos de sites</strong> que você gosta, pra alinhar o gosto visual.",
        ],
      },
      {
        type: "p",
        html: "Quem chega com esse material organizado corta boa parte do cronograma. O checklist completo, com o que fazer quando algo ainda falta, está em <a href=\"/blog/o-que-preparar-antes-de-criar-um-site/\">o que preparar antes de criar o site da sua empresa</a>, e o jeito de transformar essa informação em texto que convence está em <a href=\"/blog/como-escrever-os-textos-do-site/\">como escrever os textos do site</a>. O que costuma levar cada tipo de projeto está em <a href=\"/blog/quanto-tempo-demora-construir-um-site/\">quanto tempo demora pra construir um site</a>.",
      },
      { type: "h2", text: "Passo 5: decida quem vai fazer" },
      {
        type: "p",
        html: "Aqui entram duas escolhas. A primeira é o tipo de entrega: <a href=\"/blog/template-pronto-ou-site-sob-medida/\">template pronto ou site sob medida</a>, que muda prazo, identidade e flexibilidade. A segunda é o investimento, e o que pesa nele está em <a href=\"/blog/quanto-custa-um-site-profissional/\">quanto custa um site profissional</a>. Seja quem for o fornecedor, faça três perguntas antes de fechar: o domínio fica no meu nome? O que vem na entrega? Quem cuida do site depois que ele estiver no ar? Pra comparar os tipos de fornecedor, veja <a href=\"/blog/agencia-ou-freelancer-para-fazer-site/\">agência, freelancer ou criador de site</a>.",
      },
      { type: "h2", text: "Passo 6: revise antes de publicar" },
      {
        type: "p",
        html: "Antes de ir pro ar, abra o site no celular, que é de onde vem a maior parte das visitas de um negócio local, e confira o que importa:",
      },
      {
        type: "ul",
        items: [
          "O botão de contato funciona e leva pro lugar certo.",
          "Telefone, endereço e horário estão corretos.",
          "Os textos estão sem erro e dizem o que você realmente oferece.",
          "O site abre com cadeado (https) e carrega em poucos segundos. Se aparecer aviso de \"não seguro\", veja <a href=\"/blog/site-nao-seguro-certificado-ssl-https/\">o que é o certificado SSL</a>.",
          "Se o site tem formulário, cookies ou analytics, a política está publicada. Veja o que ela precisa dizer em <a href=\"/blog/lgpd-politica-de-privacidade-no-site/\">LGPD e política de privacidade no site</a>.",
        ],
      },
      { type: "h2", text: "Passo 7: publique, apareça e acompanhe" },
      {
        type: "p",
        html: "Site publicado não significa site encontrado. Ele precisa ser indexado pelo Google, o que leva de dias a algumas semanas, e o que fazer nesse intervalo está em <a href=\"/blog/site-novo-nao-aparece-no-google-quanto-tempo/\">site novo não aparece no Google</a>. Cadastre o site no Google Search Console, que é gratuito, e cuide também do seu <a href=\"/blog/google-meu-negocio-guia-completo/\">Perfil da Empresa no Google</a>, que é o que aparece no mapa. Se depois de um tempo o negócio ainda não aparece, o diagnóstico está em <a href=\"/blog/por-que-meu-negocio-nao-aparece-no-google/\">por que seu negócio não aparece no Google</a>. Depois de publicado, acompanhe os resultados: veja <a href=\"/blog/como-saber-quantas-pessoas-visitam-meu-site/\">como saber quantas pessoas visitam o seu site</a> e quais números olhar. E pra ele continuar funcionando, vale entender a <a href=\"/blog/por-que-site-precisa-de-manutencao/\">manutenção que todo site pede</a>.",
      },
      { type: "h2", text: "E se eu só tenho Instagram?" },
      {
        type: "p",
        html: "O Instagram ajuda, mas o endereço e o algoritmo não são seus. Quem pesquisa um serviço no Google procura algo que possa abrir e entender rápido, e é aí que o site entra. Já falamos disso em <a href=\"/blog/so-instagram-nao-basta-negocio-precisa-de-site/\">só Instagram não basta</a>.",
      },
      {
        type: "p",
        html: "Se você quer sair do papel, a página de <a href=\"/site-institucional/\">site institucional</a> mostra como a EngeTech Reis conduz o projeto do briefing até o ar, e a de <a href=\"/criar-landing-page/\">criação de landing page</a> detalha o formato mais enxuto. Também dá pra chamar no WhatsApp e contar o seu caso.",
      },
    ],
    faqs: [
      {
        q: "Quais são os passos pra criar um site pra empresa?",
        a: "Definir o objetivo, escolher e registrar o domínio, contratar a hospedagem, juntar o material (logo, fotos, textos e contatos), decidir quem vai fazer, revisar antes de publicar e, depois de no ar, cadastrar no Google e acompanhar os resultados.",
      },
      {
        q: "Preciso saber programar pra ter um site?",
        a: "Não. Você precisa saber o que o seu negócio oferece e o que quer que o visitante faça. A parte técnica fica com quem constrói o site, e a sua parte é fornecer o conteúdo e aprovar as etapas.",
      },
      {
        q: "O que preciso ter pronto antes de começar o site?",
        a: "Logo, fotos reais, a lista de serviços, dados de contato e exemplos de sites de que você gosta. Chegar com esse material organizado encurta o prazo do projeto.",
      },
      {
        q: "O domínio precisa estar no meu nome?",
        a: "Sim, o ideal é que o domínio seja registrado no seu CPF ou no CNPJ da empresa. Assim você pode trocar de fornecedor sem perder o endereço que seus clientes já conhecem.",
      },
      {
        q: "Depois que o site fica pronto, ele aparece sozinho no Google?",
        a: "Não imediatamente. O Google precisa indexar o site, o que leva de dias a semanas. Cadastrar no Search Console e cuidar do Perfil da Empresa no Google ajuda a ser encontrado.",
      },
    ],
  },
  {
    slug: "quanto-tempo-demora-construir-um-site",
    titleTag: "Quanto Tempo Demora pra Construir um Site",
    metaDescription:
      "Quanto tempo demora pra construir um site profissional? Veja o prazo real por tipo de projeto e o que faz esse prazo aumentar ou diminuir na prática.",
    h1: "Quanto tempo demora pra construir um site profissional",
    excerpt:
      "Não existe um prazo único pra todo mundo. Veja o que determina quanto tempo leva pra um site ficar pronto, e por que prazo bom demais também é sinal de alerta.",
    keyword: "quanto tempo demora pra construir um site",
    category: "Manutenção",
    date: "2026-09-23",
    readingTime: "5 min",
    body: [
      {
        type: "p",
        html: "\"Quanto tempo demora pra construir um site profissional?\" é uma das primeiras perguntas de quem está fechando esse tipo de projeto, e a resposta muda bastante dependendo do que está sendo construído. Um site nunca fica pronto no mesmo dia, mas também não precisa levar meses. O prazo real depende de poucas variáveis, e dá pra entender cada uma delas antes mesmo de pedir o orçamento.",
      },
      { type: "h2", text: "O prazo muda conforme o tipo de site" },
      {
        type: "p",
        html: "Uma <a href=\"/criar-landing-page/\">landing page</a> (página única, focada em converter) e um <a href=\"/site-institucional/\">site institucional</a> (várias páginas, mais profundidade) não seguem o mesmo cronograma, porque não é o mesmo tamanho de projeto. Na EngeTech Reis, por exemplo, uma landing page costuma ficar pronta em até 7 dias úteis depois do briefing, e o <a href=\"/chatbot-para-site/\">chatbot</a> que acompanha ela, em até 5 dias úteis. Já um site institucional com 5 a 8 páginas costuma levar de 15 a 30 dias úteis, também contados a partir do briefing. A diferença não é só o número de páginas: é a quantidade de conteúdo, estrutura e decisão que cada formato exige.",
      },
      { type: "h2", text: "O que faz esse prazo aumentar" },
      {
        type: "ul",
        items: [
          "<strong>Número de páginas e seções.</strong> Cada página nova é conteúdo novo pra escrever, revisar e organizar, não só um layout a mais.",
          "<strong>Site sob medida em vez de template.</strong> Um <a href=\"/blog/template-pronto-ou-site-sob-medida/\">tema pronto adaptado</a> sai mais rápido justamente porque o design já existe. Um projeto desenhado do zero pro seu negócio leva mais tempo porque envolve criação de verdade.",
          "<strong>Integrações extras.</strong> Chatbot, formulário, blog: cada peça a mais soma tempo de configuração e teste antes de publicar.",
          "<strong>Conteúdo que ainda não existe.</strong> Fotos, textos e informações do negócio que precisam ser levantadas do zero atrasam o projeto mais do que qualquer parte técnica.",
          "<strong>Tempo de aprovação do cliente.</strong> Cada rodada de revisão parada esperando resposta é um dia a mais no cronograma, mesmo que o trabalho técnico já esteja pronto.",
        ],
      },
      {
        type: "quote",
        text: "O prazo mais apertado raramente é o de quem está escrevendo o código. É o tempo que leva pra decisão e aprovação acontecerem do outro lado.",
      },
      { type: "h2", text: "O que ajuda o projeto andar mais rápido" },
      {
        type: "p",
        html: "Chegar no briefing com fotos, textos e informações do negócio já organizados corta uma boa parte do tempo que normalmente se perde levantando esse material no meio do projeto. O mesmo vale pra aprovação: responder rápido cada etapa (identidade visual, conteúdo, revisão final) mantém o cronograma original, enquanto cada resposta demorada empurra a entrega pra mais longe.",
      },
      { type: "h2", text: "Por que vale desconfiar de prazo bom demais" },
      {
        type: "p",
        html: "Um site entregue em poucas horas geralmente não foi desenhado do zero, é um <a href=\"/blog/template-pronto-ou-site-sob-medida/\">template revendido</a> com logo e cor trocados. Isso não é necessariamente errado, mas é outro tipo de entrega, sem identidade própria e, na maioria das vezes, sem o trabalho técnico de SEO que faz o site aparecer no Google. Prazo curto demais, junto com preço muito abaixo do mercado, costuma ser sinal de que o projeto pulou etapas, não de que o profissional é mais rápido que os outros.",
      },
      { type: "h2", text: "O prazo de entrega não é a última etapa" },
      {
        type: "p",
        html: "Ficar pronto rápido resolve só a primeira parte. Depois de publicado, o site continua dependendo de hospedagem paga, domínio renovado e conteúdo atualizado pra continuar funcionando, e isso já é outra fase, a de manutenção, não a de construção. Já detalhamos isso em <a href=\"/blog/por-que-site-precisa-de-manutencao/\">por que todo site precisa de manutenção</a>: o prazo de entrega é só o começo do que mantém um site de pé.",
      },
      {
        type: "p",
        html: "Se você está avaliando fazer um site e quer entender o prazo real pro seu caso, dá pra ver os detalhes na página de <a href=\"/site-institucional/\">site institucional</a>, ou chamar no WhatsApp pra receber um prazo específico pro seu projeto.",
      },
    ],
    faqs: [
      {
        q: "Quanto tempo leva pra construir uma landing page?",
        a: "Na EngeTech Reis, uma landing page costuma ficar pronta em até 7 dias úteis depois do briefing. O chatbot que acompanha ela, quando incluso, fica pronto em até 5 dias úteis.",
      },
      {
        q: "Quanto tempo leva pra construir um site institucional?",
        a: "Um site institucional com 5 a 8 páginas costuma levar de 15 a 30 dias úteis depois do briefing, dependendo do número de páginas e da velocidade de aprovação do cliente.",
      },
      {
        q: "O que mais atrasa a entrega de um site?",
        a: "Na maioria dos casos, não é a parte técnica: é conteúdo que ainda não existe (fotos, textos, informações do negócio) e o tempo que o cliente leva pra aprovar cada etapa. Chegar com esse material organizado e responder rápido mantém o prazo original.",
      },
      {
        q: "Um site entregue em poucas horas é motivo de desconfiança?",
        a: "Pode ser. Prazo muito curto geralmente significa um template revendido com logo e cor trocados, não um projeto desenhado do zero. Não é errado por si só, mas é outro tipo de entrega, sem identidade própria nem o trabalho técnico de SEO.",
      },
    ],
  },
  {
    slug: "site-fora-do-ar-causas-comuns",
    titleTag: "Site Fora do Ar: o que Fazer e Causas Comuns",
    metaDescription:
      "Seu site está fora do ar? Veja o que fazer agora, como saber se caiu só pra você, o que cada mensagem de erro indica e as causas mais comuns.",
    h1: "Site fora do ar: o que fazer agora e as causas mais comuns",
    excerpt:
      "O telefone não toca e ninguém percebe o motivo até checar o site. Veja os motivos mais comuns de um site sair do ar e como evitar cada um deles.",
    keyword: "site fora do ar",
    category: "Manutenção",
    date: "2026-09-16",
    readingTime: "7 min",
    body: [
      {
        type: "p",
        html: "Site fora do ar do nada, sem aviso e sem ninguém saber o motivo. Se é isso que está acontecendo com você agora, respira: na maioria das vezes não é um defeito misterioso, é uma causa concreta e conhecida, como domínio vencido, hospedagem suspensa ou certificado expirado. Abaixo está primeiro o que fazer agora, na ordem certa, e depois as causas mais comuns e como evitar que se repita.",
      },
      { type: "h2", text: "Como saber se o site está fora do ar pra todo mundo" },
      {
        type: "p",
        html: "Antes de qualquer coisa, descubra se o site caiu de verdade ou se o problema é só no seu aparelho. Abra o endereço no celular usando os dados móveis, com o Wi-Fi desligado. Peça pra alguém de outro lugar tentar abrir. Também existem sites gratuitos de verificação que testam o seu endereço a partir de outros servidores e dizem se ele responde. Se abre pra todo mundo menos pra você, o problema é a sua rede ou o navegador, e não o site.",
      },
      { type: "h2", text: "O que cada mensagem de erro costuma indicar" },
      {
        type: "p",
        html: "A tela que aparece no lugar do site já diz muito sobre a causa. Não é diagnóstico fechado, mas aponta por onde começar:",
      },
      {
        type: "ul",
        items: [
          "<strong>\"Não é possível acessar esse site\" ou endereço não encontrado.</strong> Costuma indicar problema no domínio: vencido, suspenso ou com a configuração de endereço alterada.",
          "<strong>Página do provedor dizendo que a conta está suspensa.</strong> A hospedagem foi bloqueada, quase sempre por fatura em aberto.",
          "<strong>\"Sua conexão não é particular\" ou \"não seguro\".</strong> O certificado SSL venceu ou não está instalado direito.",
          "<strong>Página em branco ou erro 500.</strong> Algo quebrou no servidor, muitas vezes logo depois de uma alteração no site.",
          "<strong>Erro 404, página não encontrada.</strong> O site está no ar, mas aquela página específica foi removida ou o link está errado.",
          "<strong>\"Fora do ar temporariamente\" ou \"em manutenção\".</strong> O provedor ou quem cuida do site está fazendo uma manutenção. Se a mensagem não some em algumas horas, vale perguntar.",
        ],
      },
      { type: "h2", text: "Meu site está fora do ar, o que fazer agora" },
      {
        type: "p",
        html: "Confirmado que caiu pra todo mundo, siga esta ordem. Ela resolve a maior parte dos casos sem precisar de nenhum conhecimento técnico:",
      },
      {
        type: "ul",
        items: [
          "<strong>Veja se o domínio está em dia.</strong> Entre no site onde você registrou o domínio (para .com.br, o Registro.br ou o seu provedor) e confira a data de vencimento.",
          "<strong>Veja se a hospedagem está ativa.</strong> Abra o painel do provedor e confira se existe fatura em aberto ou aviso de suspensão.",
          "<strong>Olhe o aviso que aparece na tela.</strong> “Site não seguro” aponta para o certificado SSL. Página em branco ou erro de servidor aponta para a hospedagem ou para uma alteração recente.",
          "<strong>Lembre da última mudança.</strong> Se o site caiu logo depois de alterar algo, desfazer essa alteração costuma resolver.",
          "<strong>Chame o suporte do provedor</strong> com o que você já levantou. Quem chega com essas informações costuma ser atendido muito mais rápido.",
        ],
      },
      {
        type: "p",
        html: "Se nada disso explicar, ou se você preferir não mexer nisso sozinho, o melhor é ter alguém responsável pelo site. É o que a <a href=\"/blog/por-que-site-precisa-de-manutencao/\">manutenção de site</a> resolve.",
      },
      {
        type: "p",
        html: "Resolvido o susto, vale entender o que derrubou o site, porque quase sempre é uma destas causas, e todas têm prevenção simples.",
      },
      { type: "h2", text: "Domínio vencido" },
      {
        type: "p",
        html: "O domínio (o endereço do site, tipo seusite.com.br) tem validade e precisa ser renovado todo ano. Quando ninguém renova a tempo, o site sai do ar de uma hora pra outra, mesmo que a hospedagem esteja em dia e tudo mais esteja funcionando normalmente por trás. Se a renovação demora demais, existe até o risco de outra pessoa registrar o mesmo domínio, o que complica ainda mais recuperar o endereço original. Por isso o registro deve ficar no seu CPF ou CNPJ, com renovação acompanhada, como explico em <a href=\"/blog/como-escolher-nome-de-dominio-do-site/\">como escolher o nome do domínio</a>.",
      },
      { type: "h2", text: "Hospedagem atrasada ou suspensa" },
      {
        type: "p",
        html: "A hospedagem é o serviço que mantém os arquivos do site acessíveis na internet, e ela também depende de pagamento em dia. Quando a fatura atrasa, a maioria dos provedores suspende a conta depois de um prazo, e o site simplesmente para de carregar, sem nenhum aviso prévio pro visitante. É uma das causas mais comuns justamente porque costuma passar despercebida até alguém tentar acessar o site e não conseguir. O que olhar ao contratar ou revisar o seu plano está em <a href=\"/blog/hospedagem-de-site-o-que-e-e-como-escolher/\">hospedagem de site: o que é e como escolher</a>.",
      },
      { type: "h2", text: "Certificado de segurança (SSL) expirado" },
      {
        type: "p",
        html: "O certificado de segurança é o que garante o cadeado ao lado do endereço do site, e ele também vence. Quando isso acontece, o navegador passa a mostrar um aviso grande de \"site não seguro\" antes mesmo de carregar a página, e boa parte de quem chega desiste ali, sem nem tentar continuar. Na prática o site ainda existe, mas fica efetivamente fora do ar pra quem visita. Se quiser entender o que é esse certificado e o que cobrar de quem cuida do seu site, veja <a href=\"/blog/site-nao-seguro-certificado-ssl-https/\">site não seguro e certificado SSL</a>.",
      },
      { type: "h2", text: "Mudança feita sem testar antes" },
      {
        type: "p",
        html: "Trocar um texto, subir uma imagem nova ou mexer em alguma configuração parece simples, mas um erro nesse processo, como um arquivo corrompido ou uma configuração errada, pode derrubar o site inteiro. É mais comum em alterações feitas às pressas, sem checar o resultado antes de considerar a tarefa concluída.",
      },
      { type: "h2", text: "Instabilidade do provedor de hospedagem" },
      {
        type: "p",
        html: "Às vezes a causa não está do lado do dono do site: o próprio provedor de hospedagem passa por uma instabilidade, manutenção ou pane, e todos os sites hospedados ali saem do ar juntos por um tempo. Esse tipo de queda foge do controle de quem administra o site, mas ainda assim vale ter alguém acompanhando pra saber que aconteceu e confirmar quando volta.",
      },
      {
        type: "quote",
        text: "Nenhuma dessas causas aparece com aviso prévio. O primeiro sinal costuma ser o cliente que tentou entrar no site, não conseguiu, e foi direto pro concorrente que apareceu do lado.",
      },
      { type: "h2", text: "Como descobrir que o site caiu antes do cliente" },
      {
        type: "p",
        html: "O problema raramente é só o site sair do ar, é ninguém perceber a tempo. Sem alguém de olho, um site pode ficar fora do ar por dias antes que o próprio dono descubra, geralmente porque um cliente comentou ou porque ele mesmo tentou acessar por acaso. Ter um lembrete de renovação de domínio, um alerta de vencimento de certificado e alguém checando o site com regularidade é o que fecha essa brecha antes que ela vire prejuízo.",
      },
      { type: "h2", text: "Como evitar" },
      {
        type: "ul",
        items: [
          "Renovar domínio e hospedagem com antecedência, de preferência com renovação automática ativada.",
          "Acompanhar a validade do certificado de segurança, já que muitos provedores renovam automático, mas nem todos.",
          "Testar qualquer mudança no site antes de considerar a tarefa concluída, mesmo uma alteração pequena.",
          "Ter alguém responsável por checar se o site está no ar com regularidade, não só na hora em que algo já deu errado.",
        ],
      },
      {
        type: "p",
        html: "Isso é justamente o que cobre a <a href=\"/blog/por-que-site-precisa-de-manutencao/\">manutenção de site</a>: alguém cuidando desses detalhes pra que você não precise lembrar de renovação de domínio ou de certificado no meio da rotina do seu negócio. No <a href=\"/site-institucional/\">site institucional</a> da EngeTech Reis, o plano de manutenção parte de R$130 por mês e cobre exatamente esses pontos. Se o seu site já caiu alguma vez sem você saber o motivo, ou se você não tem certeza de quem está cuidando disso hoje, dá pra chamar no WhatsApp pra tirar dúvida sobre o seu caso.",
      },
    ],
    faqs: [
      {
        q: "Como saber se um site está fora do ar só pra mim?",
        a: "Abra o endereço no celular com os dados móveis, peça pra alguém de outro lugar testar ou use um site gratuito de verificação. Se abre pra todo mundo menos pra você, o problema é a sua rede ou o navegador, não o site.",
      },
      {
        q: "O que significa site fora do ar temporariamente?",
        a: "Normalmente é uma manutenção do provedor de hospedagem ou de quem cuida do site. Se a mensagem continuar depois de algumas horas, vale acionar o suporte, porque pode ser outro problema.",
      },
      {
        q: "O que fazer quando o site sai do ar?",
        a: "Primeiro confirme que não é a sua internet, abrindo o site em outra rede. Depois confira se o domínio e a hospedagem estão em dia, veja se o certificado de segurança venceu e lembre de qualquer mudança feita pouco antes da queda. Com isso em mãos, acione o suporte do provedor.",
      },
      {
        q: "Qual é a causa mais comum de um site sair do ar?",
        a: "Domínio vencido e hospedagem atrasada são as causas mais comuns, porque dependem de renovação periódica que costuma passar despercebida até o site parar de carregar.",
      },
      {
        q: "Por que meu site mostra aviso de 'não seguro' mesmo estando no ar?",
        a: "Provavelmente o certificado de segurança (SSL) do site venceu. O navegador passa a exibir esse aviso antes mesmo de carregar a página, e boa parte de quem chega desiste ali, então na prática o site fica efetivamente fora do ar pra quem visita.",
      },
      {
        q: "Como sei se meu site caiu sem eu perceber?",
        a: "Sem alguém checando com regularidade, um site pode ficar fora do ar por dias sem que o dono saiba, geralmente até um cliente comentar ou até ele mesmo tentar acessar por acaso. Um serviço de manutenção inclui esse acompanhamento.",
      },
      {
        q: "Site fora do ar por causa do provedor de hospedagem é minha responsabilidade?",
        a: "Não diretamente, esse tipo de queda foge do controle de quem administra o site. Mesmo assim, vale ter alguém acompanhando pra confirmar quando o problema aconteceu e quando o site voltou ao normal.",
      },
    ],
  },
  {
    slug: "por-que-site-precisa-de-manutencao",
    titleTag: "Manutenção de Site: Por que É Essencial",
    metaDescription:
      "Manutenção de site: o que ela inclui na prática, por que todo site precisa dela e o que acontece quando ninguém cuida do seu depois de publicado.",
    h1: "Por que todo site precisa de manutenção (e o que acontece se você não fizer)",
    excerpt:
      "Publicar o site não é a linha de chegada. Veja o que entra na manutenção de site, o que acontece quando ela não existe e por que isso pesa mais do que parece.",
    keyword: "manutenção de site",
    category: "Manutenção",
    date: "2026-09-09",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "Depois que o site vai ao ar, é comum o dono do negócio riscar aquilo da lista de pendências e nunca mais voltar a pensar nele, como se fosse uma obra concluída. Só que site não é isso: ele depende de hospedagem paga em dia, domínio renovado, certificado de segurança válido e conteúdo que continua batendo com a realidade do negócio. Essa manutenção de site é o que garante que o que foi publicado continue funcionando, e continue verdadeiro, meses depois do lançamento.",
      },
      { type: "h2", text: "O que entra dentro da manutenção de site" },
      {
        type: "p",
        html: "Manutenção não é só \"mexer no design de vez em quando\". Na prática, cobre uma lista mais concreta e menos visível do que parece:",
      },
      {
        type: "ul",
        items: [
          "<strong>Hospedagem paga e ativa.</strong> Sem isso o site simplesmente para de existir, não importa quão bom seja o conteúdo dele.",
          "<strong>Domínio renovado.</strong> O endereço do site tem validade, e deixar vencer pode até permitir que outra pessoa registre o mesmo domínio depois.",
          "<strong>Certificado de segurança (SSL) válido.</strong> É o que mantém o cadeado no navegador. Quando vence, o próprio navegador avisa o visitante que o site \"não é seguro\".",
          "<strong>Atualização de conteúdo.</strong> Horário, preço, serviço novo, promoção que já acabou: informação parada no site vira informação errada.",
          "<strong>Correção de link quebrado e ajuste técnico.</strong> Pequenos problemas que vão surgindo com o tempo, e que ninguém nota até esbarrar neles.",
          "<strong>Alguém de olho se o site está no ar.</strong> Sem isso, um site pode ficar fora do ar por dias sem que o próprio dono saiba.",
        ],
      },
      { type: "h2", text: "O que acontece quando ninguém cuida disso depois de publicado" },
      {
        type: "p",
        html: "Nenhum desses pontos falha de uma vez só, no dia seguinte à publicação. Eles vão se acumulando devagar, até o dia em que um deles vira um problema visível pro cliente:",
      },
      {
        type: "ul",
        items: [
          "O domínio vence sem ninguém perceber, e o site some do ar até ser renovado, ou pior, fica disponível pra outra pessoa registrar.",
          "O certificado de segurança expira, o navegador passa a mostrar aviso de site inseguro, e boa parte de quem chega desiste antes mesmo de ler qualquer coisa.",
          "A hospedagem fica em atraso e o site sai do ar inteiro, sem aviso prévio pro visitante nem pro dono do negócio.",
          "O horário de funcionamento, o preço ou a promoção mostrados no site já não valem mais há meses, e o cliente descobre isso só quando chega lá.",
          "Links quebrados vão se acumulando, o que afeta tanto a experiência de quem visita quanto a forma como o Google avalia o site.",
        ],
      },
      { type: "h2", text: "Site \"pronto\" não é site parado" },
      {
        type: "p",
        html: "Existe a ideia de que só site feito em plataforma tipo WordPress precisa de manutenção, porque tem plugin pra atualizar e brecha de segurança pra corrigir. Um site mais simples, sem esse tipo de estrutura, ainda assim depende de hospedagem paga, domínio renovado e certificado válido, e ainda assim carrega informação que muda conforme o negócio muda. A manutenção pode ser mais leve num caso do que no outro, mas ela não deixa de existir só porque o site é simples.",
      },
      {
        type: "quote",
        text: "Um site publicado e esquecido não fica parado, ele vai enfraquecendo aos poucos. Link quebra, informação envelhece, certificado vence. Ninguém percebe até o dia em que o cliente não consegue nem abrir a página.",
      },
      { type: "h2", text: "Quanto custa não fazer manutenção" },
      {
        type: "p",
        html: "O custo de pular a manutenção raramente aparece na hora. Ele aparece semanas ou meses depois, como um domínio perdido bem na época de mais movimento, como um cliente que fecha a aba ao ver o aviso de site inseguro, ou como <a href=\"/blog/site-fora-do-ar-causas-comuns/\">dias inteiros de site fora do ar</a> sem que ninguém tenha notado a tempo. Comparado a isso, o custo mensal de manter tudo funcionando é pequeno, e é justamente o tipo de gasto que evita um prejuízo bem maior lá na frente.",
      },
      { type: "h2", text: "Como isso funciona na EngeTech Reis" },
      {
        type: "p",
        html: "No <a href=\"/site-institucional/\">site institucional</a> da EngeTech Reis, o plano de manutenção parte de R$130 por mês e cobre hospedagem, atualização de conteúdo e suporte técnico, pra você não precisar lembrar de renovação de domínio, certificado ou de avisar quando alguma informação do site mudou. Se o seu site já está no ar, mas ninguém cuida dele há um tempo, ou se você ainda está decidindo criar um, dá pra ver os detalhes na página de site institucional, ou chamar no WhatsApp pra tirar dúvida sobre o seu caso.",
      },
    ],
    faqs: [
      {
        q: "O que está incluso na manutenção de um site?",
        a: "Normalmente cobre hospedagem, atualização de conteúdo e suporte técnico. Dependendo do plano, também inclui renovação de domínio e do certificado de segurança, além de ajustes pontuais e correção de link quebrado.",
      },
      {
        q: "Um site simples, com poucas páginas, também precisa de manutenção?",
        a: "Sim. Mesmo um site simples depende de hospedagem paga, domínio renovado e certificado de segurança válido pra continuar no ar, e costuma carregar informação (horário, preço, serviço) que muda conforme o negócio muda.",
      },
      {
        q: "O que acontece se o domínio do site vencer?",
        a: "O site sai do ar até o domínio ser renovado. Em alguns casos, se a renovação demora demais, o mesmo domínio pode ficar disponível pra outra pessoa registrar, o que complica ainda mais recuperar o endereço original.",
      },
      {
        q: "Quanto custa a manutenção de um site na EngeTech Reis?",
        a: "No site institucional, o plano de manutenção parte de R$130 por mês e cobre hospedagem, atualização de conteúdo e suporte técnico. O valor final pode variar conforme o escopo do site.",
      },
    ],
  },
  {
    slug: "erros-perfil-da-empresa-google",
    titleTag: "Erros no Perfil da Empresa no Google",
    metaDescription:
      "Erros no Perfil da Empresa no Google que fazem seu negócio sumir do mapa: veja os mais comuns e como corrigir cada um antes que custem cliente.",
    h1: "Erros comuns que fazem seu Perfil da Empresa não aparecer no Google",
    excerpt:
      "A ficha existe, mas o telefone não toca. Veja os erros mais comuns que travam um Perfil da Empresa no Google e como corrigir cada um, um por um.",
    keyword: "erros no perfil da empresa no google",
    category: "Presença no Google",
    date: "2026-09-02",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "Já explicamos em detalhe <a href=\"/blog/google-meu-negocio-guia-completo/\">como criar e manter o Perfil da Empresa no Google</a>, mas criar a ficha certo é só metade do caminho. É comum o dono de negócio ter o perfil ativo há meses e mesmo assim continuar sem aparecer no mapa, ou aparecer pra busca errada. Na maioria das vezes não é falta de sorte, é um erro específico dentro da própria ficha que está segurando o resultado. Aqui estão os mais comuns, e o que fazer em cada um.",
      },
      { type: "h2", text: "Categoria genérica ou errada" },
      {
        type: "p",
        html: "O Google usa a categoria principal do perfil pra decidir em quais buscas você entra. Uma clínica de estética cadastrada só como \"clínica\", ou um eletricista cadastrado como \"loja de material elétrico\", perde justamente as buscas mais específicas, que são as que trazem cliente pronto pra fechar. Vale revisar a categoria de tempos em tempos e usar categorias secundárias quando fizer sentido, em vez de deixar só a mais genérica.",
      },
      { type: "h2", text: "Endereço ou área de atendimento que não bate com a realidade" },
      {
        type: "p",
        html: "Cadastrar um endereço que não reflete onde o negócio realmente atende, seja um bairro distante só pra tentar aparecer em mais buscas, seja uma área de atendimento maior do que a que você cobre de verdade, faz o Google te mostrar pra gente errada e deixar de te mostrar pra gente certa. Esse tipo de inconsistência também é um dos motivos mais comuns de o Google suspender um perfil depois de uma denúncia ou revisão.",
      },
      { type: "h2", text: "Nome do negócio com palavra-chave enfiada à força" },
      {
        type: "p",
        html: "É tentador colocar o serviço dentro do próprio nome, tipo \"Clínica Bela Estética Facial Botox Harmonização\", achando que isso ajuda a ranquear. O Google trata isso como violação das diretrizes do perfil, e o resultado costuma ser o oposto do esperado: perfil sinalizado, suspenso ou obrigado a passar por uma revisão manual antes de voltar a aparecer. O nome cadastrado precisa ser o nome real do negócio, do jeito que aparece na fachada e nos documentos.",
      },
      { type: "h2", text: "Mais de uma ficha pro mesmo negócio" },
      {
        type: "p",
        html: "Ficha duplicada acontece com frequência quando o negócio mudou de endereço, trocou de responsável ou alguém criou um segundo perfil sem saber que já existia um. O Google divide as avaliações e os sinais de confiança entre as duas fichas, o que enfraquece as duas ao mesmo tempo. Vale pesquisar o nome do negócio periodicamente pra confirmar que só existe uma ficha ativa.",
      },
      { type: "h2", text: "Fotos genéricas, poucas ou desatualizadas" },
      {
        type: "p",
        html: "Perfil sem foto, com imagem de banco de imagem ou com fotos de anos atrás passa a impressão de um negócio parado, mesmo que não esteja. Fachada atual, ambiente interno, equipe e trabalho entregue pesam na decisão de quem está comparando opções no mapa antes de escolher pra quem vai mandar mensagem.",
      },
      { type: "h2", text: "Avaliações sem nenhuma resposta" },
      {
        type: "p",
        html: "Não responder avaliação, boa ou ruim, é um erro silencioso: não derruba o perfil da noite pro dia, mas mostra pra quem está pesquisando que não tem ninguém cuidando daquela ficha. Responder mostra atenção, e responder uma avaliação ruim com educação muitas vezes pesa mais a favor do negócio do que contra.",
      },
      { type: "h2", text: "Horário desatualizado" },
      {
        type: "p",
        html: "Horário errado no perfil faz o cliente aparecer na porta fechada, ou desistir de ir achando que o negócio já fechou. Feriado, mudança de expediente e horário especial de fim de ano são os pontos que mais ficam esquecidos, justamente porque são exceções que exigem lembrar de atualizar.",
      },
      {
        type: "quote",
        text: "Nenhum desses erros aparece sozinho como aviso na tela. Eles só aparecem como um telefone que não toca e um perfil que nunca sobe de posição.",
      },
      { type: "h2", text: "Verificação nunca concluída" },
      {
        type: "p",
        html: "Às vezes o perfil foi criado, mas a etapa de verificação (cartão pelo correio, ligação, vídeo, dependendo do tipo de negócio) ficou pra depois e nunca foi terminada. Sem essa confirmação, o Google não coloca o perfil no mapa nem no bloco de resultado local, não importa quão completo esteja o resto da ficha.",
      },
      { type: "h2", text: "Como revisar sua ficha agora" },
      {
        type: "ul",
        items: [
          "Confira se a categoria principal ainda é a mais precisa pro que você faz hoje.",
          "Confirme que o endereço ou a área de atendimento cadastrada bate com onde você realmente atua.",
          "Veja se o nome cadastrado é só o nome real do negócio, sem serviço nem palavra-chave embutida.",
          "Pesquise o nome do negócio pra garantir que não existe uma segunda ficha ativa.",
          "Suba uma foto atual se a mais recente já tiver alguns meses.",
          "Responda qualquer avaliação pendente, mesmo que seja só um agradecimento curto.",
          "Confirme se o horário reflete o funcionamento real, incluindo qualquer exceção próxima.",
        ],
      },
      {
        type: "p",
        html: "Esses ajustes não substituem o que já cobrimos no <a href=\"/blog/google-meu-negocio-guia-completo/\">guia completo de Google Meu Negócio</a>, eles complementam: o guia mostra como montar a ficha do zero, este artigo mostra onde ela costuma travar depois de pronta. Se você já tem site mas nunca revisou a ficha do mapa junto com ele, ou ainda nem tem um site pra apoiar essa presença, a EngeTech Reis monta os dois juntos, pensados pro seu bairro e pro seu nicho. Dá pra ver como isso funciona na página de <a href=\"/site-institucional/\">site institucional</a>, ou chamar no WhatsApp pra tirar dúvida sobre o seu caso.",
      },
    ],
    faqs: [
      {
        q: "Por que meu Perfil da Empresa no Google não aparece mesmo estando completo?",
        a: "Ficha completa não é garantia se algum detalhe específico estiver errado: categoria genérica, endereço ou área de atendimento que não bate com a realidade, ficha duplicada ou verificação nunca concluída são os motivos mais comuns disso acontecer mesmo com o perfil aparentemente pronto.",
      },
      {
        q: "Colocar o serviço no nome do perfil ajuda a ranquear?",
        a: "Não, e pode até prejudicar. O Google trata nome com palavra-chave embutida como violação das diretrizes, o que pode levar o perfil a ser sinalizado ou suspenso até passar por revisão. O nome cadastrado precisa ser o nome real do negócio.",
      },
      {
        q: "Ter duas fichas do mesmo negócio no Google é um problema?",
        a: "Sim. As avaliações e os sinais de confiança ficam divididos entre as duas fichas, o que enfraquece as duas ao mesmo tempo. Vale pesquisar o nome do negócio de vez em quando pra confirmar que só existe uma ficha ativa.",
      },
      {
        q: "Preciso responder todas as avaliações do meu Perfil da Empresa?",
        a: "É recomendado. Não responder não derruba o perfil na hora, mas mostra pra quem pesquisa que não tem ninguém cuidando da ficha. Responder, inclusive avaliação ruim, com educação, costuma pesar mais a favor do negócio do que contra.",
      },
    ],
  },
  {
    slug: "site-ou-perfil-da-empresa-google",
    titleTag: "Site x Perfil da Empresa no Google",
    metaDescription:
      "Site ou Perfil da Empresa no Google: entenda por que um não substitui o outro e como os dois juntos trazem mais cliente do que qualquer um sozinho.",
    h1: "Site x Perfil da Empresa no Google: por que você precisa dos dois",
    excerpt:
      "Um coloca você no mapa, o outro conta a sua história. Veja o que cada um faz que o outro não faz, e por que escolher só um deixa cliente na mesa.",
    keyword: "site ou perfil da empresa no google",
    category: "Presença no Google",
    date: "2026-08-26",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "É comum o dono de negócio achar que resolveu a presença no Google criando o <a href=\"/blog/google-meu-negocio-guia-completo/\">Perfil da Empresa</a> (o antigo Google Meu Negócio) e parando por aí, ou o contrário: investir num site bonito e nunca cuidar da ficha do mapa. Os dois erros vêm da mesma ideia errada, a de que um substitui o outro. Na prática, eles fazem trabalhos diferentes, e é quando estão juntos que o negócio aparece de verdade pra quem procura.",
      },
      { type: "h2", text: "Perfil da Empresa é distribuição, site é propriedade" },
      {
        type: "p",
        html: "O Perfil da Empresa é um espaço que o Google te empresta: ele decide o formato, o que pode aparecer e como. É rápido, gratuito e coloca você no mapa, mas o controle é do Google, não seu. Um site é o oposto: você decide a estrutura, o conteúdo, o design e o que vale a pena mostrar. Um é vitrine emprestada, o outro é terreno próprio. Faz sentido ocupar os dois, mas por motivos diferentes.",
      },
      { type: "h2", text: "O que cada um faz que o outro não faz" },
      {
        type: "p",
        html: "Colocado lado a lado, fica mais fácil ver onde cada um entrega algo que o outro não entrega:",
      },
      {
        type: "ul",
        items: [
          "<strong>O Perfil da Empresa</strong> mostra você no mapa, junto com avaliação, horário e botão de ligar direto, pro cliente que já está pesquisando algo perto dele agora.",
          "<strong>O site</strong> conta a história do negócio, mostra portfólio, explica diferencial e aparece na busca orgânica geral, não só no bloco local, alcançando quem está fora do raio imediato do mapa.",
          "<strong>O Perfil da Empresa</strong> é limitado ao formato que o Google permite: campos fixos, pouco espaço pra explicar o que te diferencia da concorrência.",
          "<strong>O site</strong> é onde cabe um formulário, um <a href=\"/blog/chatbot-para-site-como-funciona/\">chatbot</a> qualificando quem chega, ou qualquer conteúdo que precise de mais contexto do que um card no mapa comporta.",
        ],
      },
      {
        type: "quote",
        text: "O Perfil da Empresa responde \"onde fica e se está aberto agora\". O site responde \"por que escolher este e não o da esquina\". São perguntas diferentes, e o cliente faz as duas antes de decidir.",
      },
      { type: "h2", text: "O caminho que o cliente faz entre os dois" },
      {
        type: "p",
        html: "Na prática, boa parte do cliente local passa pelos dois antes de mandar mensagem. Ele pesquisa o serviço, vê o mapa com dois ou três negócios em destaque, o que já é o Perfil da Empresa trabalhando. Aí, antes de decidir, ele clica pra saber mais: quer ver fotos com mais contexto, entender os serviços exatos, ler alguma prova de que aquele negócio é sério. Se não existe site pra receber esse clique, a pesquisa para no mapa, e o mapa sozinho não convence quem ainda está comparando opções. Se existe, é o site que fecha essa etapa e leva pro contato.",
      },
      { type: "h2", text: "Ter só um dos dois deixa buraco" },
      {
        type: "p",
        html: "Só Perfil da Empresa, sem site, funciona até certo ponto: aparece no mapa, mas fica de fora da busca orgânica mais ampla e sem espaço pra convencer quem já está comparando. Só site, sem Perfil da Empresa, perde o bloco de resultado que mais gente vê primeiro numa busca local, o mapa com nome, avaliação e telefone. Nenhum dos dois cenários é errado, os dois só deixam parte do caminho descoberto.",
      },
      { type: "h2", text: "Como isso muda por tipo de negócio" },
      {
        type: "p",
        html: "Uma clínica de estética depende do Perfil da Empresa pra aparecer quando alguém pesquisa perto de casa, e do site pra explicar os procedimentos e passar confiança antes de agendar uma avaliação. Um eletricista precisa do mapa pra atender chamado de emergência no bairro certo, e do site pra mostrar os tipos de serviço que faz, já que nem todo chamado é urgente. Uma joalheria usa o Perfil da Empresa pra quem passa perto da loja, e o site pra quem pesquisa uma peça específica antes de decidir onde comprar. Muda o negócio, não muda a lógica: cada um cobre uma parte que o outro não cobre.",
      },
      {
        type: "p",
        html: "Se você já tem o Perfil da Empresa criado e verificado mas ainda não tem site, ou tem site e nunca conectou ele à ficha do mapa, a EngeTech Reis monta os dois juntos, pensados pro seu bairro e pro seu nicho. Dá pra ver como isso funciona na página de <a href=\"/site-institucional/\">site institucional</a>, ou chamar no WhatsApp pra tirar dúvida sobre o seu caso.",
      },
    ],
    faqs: [
      {
        q: "Preciso ter site e Perfil da Empresa no Google, ou só um dos dois já resolve?",
        a: "Os dois, sempre que possível. O Perfil da Empresa coloca você no mapa e no bloco de resultado local, mas o formato é limitado ao que o Google permite. O site é onde você controla o conteúdo e alcança quem pesquisa fora do raio imediato do mapa. Cada um cobre uma parte que o outro não cobre.",
      },
      {
        q: "Se eu já tenho o Perfil da Empresa completo, ainda preciso de site?",
        a: "Sim. O Perfil da Empresa é ótimo pra quem já está pesquisando perto de você agora, mas ele não aparece na busca orgânica geral e não tem espaço pra explicar diferencial, portfólio ou história do negócio. Isso é papel do site.",
      },
      {
        q: "O que aparece primeiro numa busca local, o site ou o Perfil da Empresa?",
        a: "Normalmente o bloco do mapa, com o Perfil da Empresa, aparece primeiro na busca local. Mas quem está comparando opções costuma clicar pra saber mais antes de decidir, e é aí que o site entra, se ele existir.",
      },
      {
        q: "Como conecto meu site ao Perfil da Empresa no Google?",
        a: "Basta adicionar o endereço do site no campo próprio dentro do Perfil da Empresa, em business.google.com. Vale também garantir que as informações batem nos dois lugares, nome, endereço, telefone e horário, pra não gerar confusão pro Google nem pro cliente.",
      },
    ],
  },
  {
    slug: "google-meu-negocio-guia-completo",
    titleTag: "Google Meu Negócio: Guia Completo",
    metaDescription:
      "Google Meu Negócio: guia completo pra criar, verificar e otimizar seu perfil e aparecer no mapa do Google quando o cliente procura seu serviço perto dele.",
    h1: "Google Meu Negócio: o guia completo pra aparecer no mapa",
    excerpt:
      "Ele mudou de nome pra Perfil da Empresa, mas continua sendo a ferramenta mais direta pra aparecer no mapa do Google. Veja como criar, verificar e manter o seu funcionando de verdade.",
    keyword: "google meu negócio",
    category: "Presença no Google",
    date: "2026-08-19",
    readingTime: "7 min",
    body: [
      {
        type: "p",
        html: "Quando alguém pesquisa um serviço no Google, o primeiro bloco de resultado que aparece, antes de qualquer site na lista, costuma ser o mapa com três negócios em destaque, nome, avaliação e botão de ligar. Chegar nesse bloco é o que mais gente chama de aparecer no <strong>Google Meu Negócio</strong>, mesmo o nome oficial hoje sendo Perfil da Empresa no Google. Esse guia junta o que realmente importa pra criar, verificar e manter esse perfil funcionando, sem depender de anúncio pago.",
      },
      { type: "h2", text: "O que é o Google Meu Negócio (hoje, Perfil da Empresa)" },
      {
        type: "p",
        html: "É a ficha gratuita que o Google mantém pra negócios locais: nome, categoria, endereço ou área de atendimento, horário, telefone, fotos e avaliações. Ela é o que alimenta tanto o mapa quanto o bloco de resultado que aparece do lado direito quando alguém pesquisa o nome da sua empresa. O Google trocou o nome de Google Meu Negócio pra Perfil da Empresa há um tempo, mas quase ninguém pesquisa pelo nome novo, então os dois termos apontam pra mesma coisa.",
      },
      { type: "h2", text: "Por que ele decide se você aparece no mapa" },
      {
        type: "p",
        html: "O bloco de três negócios que aparece no topo da busca local (o Google chama isso de local pack) é montado a partir de três fatores: relevância (seu perfil bate com o que a pessoa procurou), distância (o quanto você está perto de quem pesquisou) e reputação (avaliações e sinais de confiança). Um perfil vazio ou mal preenchido perde nos três ao mesmo tempo: o Google não sabe categorizar direito o seu negócio, não confirma sua área de atendimento e não tem avaliação nenhuma pra mostrar. Já vimos em detalhe <a href=\"/blog/por-que-meu-negocio-nao-aparece-no-google/\">os motivos mais comuns de uma empresa não aparecer no Google</a>, e a ficha incompleta é um dos mais frequentes.",
      },
      { type: "h2", text: "Como criar e verificar sua ficha" },
      {
        type: "p",
        html: "O processo é gratuito e feito direto pelo Google, sem precisar de ferramenta paga:",
      },
      {
        type: "ul",
        items: [
          "Acesse business.google.com e entre com uma conta Google (de preferência uma que a empresa vá manter no longo prazo, não a conta pessoal de um funcionário).",
          "Preencha nome exato do negócio, categoria principal e, se fizer sentido, categorias secundárias.",
          "Defina se você recebe cliente num endereço físico ou se atende em área de cobertura (comum em eletricista, esteticista que atende em domicílio, prestador de serviço).",
          "Confirme telefone, site (se já tiver) e horário de funcionamento real, incluindo feriado.",
          "Verifique a ficha: o Google confirma que o negócio existe de verdade, geralmente por cartão enviado no endereço, ligação, vídeo ou e-mail, dependendo do tipo de negócio.",
        ],
      },
      {
        type: "p",
        html: "Sem essa verificação, o perfil não aparece no mapa nem no local pack. É a etapa que mais gente esquece de finalizar depois de criar a ficha.",
      },
      { type: "h2", text: "O que realmente move o ranking dentro do perfil" },
      {
        type: "p",
        html: "Depois de verificado, o que faz o perfil subir de posição é manutenção constante, não um ajuste único:",
      },
      {
        type: "ul",
        items: [
          "<strong>Categoria certa.</strong> Categoria genérica ou errada faz o Google te mostrar pra busca que não tem nada a ver com o que você faz. Vale revisar de tempos em tempos se ainda é a mais precisa.",
          "<strong>Endereço ou área de atendimento correta.</strong> Se a área cadastrada não bate com onde você realmente atende, o Google mostra seu perfil pra gente errada ou deixa de mostrar pra gente certa.",
          "<strong>Fotos reais e recentes.</strong> Perfil sem foto, ou com foto de banco de imagem, passa menos confiança. Fachada, ambiente, equipe, trabalho entregue: fotos reais pesam na decisão de quem está comparando opções.",
          "<strong>Avaliações, em volume e em resposta.</strong> Não é só ter nota alta, é ter avaliação suficiente pra parecer um negócio ativo, e responder as avaliações, boas e ruins, mostra que tem gente cuidando do perfil.",
          "<strong>Horário sempre atualizado.</strong> Horário errado faz o cliente aparecer fechado, ou desistir de ir porque achou que você estava fechado. Os dois casos custam venda.",
        ],
      },
      {
        type: "quote",
        text: "O perfil não é preenchido uma vez e esquecido. Ele é ranqueado como algo vivo, e o Google percebe quando ninguém cuida dele há meses.",
      },
      {
        type: "p",
        html: "Além desses pontos de manutenção, existem alguns erros mais específicos que travam um perfil mesmo depois de criado e verificado, do nome cadastrado errado até a ficha duplicada. Detalhamos cada um, com o que fazer pra corrigir, em <a href=\"/blog/erros-perfil-da-empresa-google/\">erros comuns que fazem seu Perfil da Empresa não aparecer no Google</a>.",
      },
      { type: "h2", text: "Perfil no Google não substitui um site" },
      {
        type: "p",
        html: "O Perfil da Empresa te coloca no mapa, mas o espaço que você controla ali é limitado ao que o próprio Google permite mostrar: não dá pra explicar seus diferenciais com profundidade, contar a história do negócio ou captar cliente fora do raio imediato do mapa. Isso é papel de um site ou de uma <a href=\"/site-institucional/\">página institucional</a> própria, que trabalha junto com o perfil em vez de competir com ele. Já mostramos por aqui que <a href=\"/blog/so-instagram-nao-basta-negocio-precisa-de-site/\">rede social sozinha também não resolve isso</a>: perfil no Google e site próprio seguem a mesma lógica, cada um cobre uma parte que o outro não cobre, como detalhamos em <a href=\"/blog/site-ou-perfil-da-empresa-google/\">site x Perfil da Empresa no Google: por que você precisa dos dois</a>.",
      },
      { type: "h2", text: "Como manter isso funcionando" },
      {
        type: "p",
        html: "Depois de criado e verificado, reserve um momento por mês pra revisar o perfil: confira se o horário ainda está certo, suba uma foto nova se tiver alguma, e responda qualquer avaliação que tenha chegado. Não precisa virar uma segunda rede social pra manter, só não pode virar um cadastro esquecido que nunca mais foi aberto depois do dia em que foi criado.",
      },
      {
        type: "p",
        html: "Se você já tem site mas nunca conectou ele à sua presença no mapa, ou ainda nem tem um site pra apoiar o perfil, a EngeTech Reis monta os dois juntos, pensados pro seu bairro e pro seu nicho. Dá pra ver como isso funciona na página de <a href=\"/site-institucional/\">site institucional</a>, ou chamar no WhatsApp pra tirar dúvida sobre o seu caso.",
      },
    ],
    faqs: [
      {
        q: "Google Meu Negócio e Perfil da Empresa no Google são a mesma coisa?",
        a: "Sim. O Google renomeou a ferramenta de Google Meu Negócio pra Perfil da Empresa no Google, mas a função é a mesma: a ficha gratuita que faz seu negócio aparecer no mapa e no bloco de resultado local.",
      },
      {
        q: "É pago pra ter perfil no Google Meu Negócio?",
        a: "Não. Criar, verificar e manter o perfil é gratuito, direto pelo site business.google.com. O que existe pago é anúncio local, que é uma ferramenta separada.",
      },
      {
        q: "Quanto tempo leva pra aparecer no mapa depois de criar o perfil?",
        a: "Depois da verificação (que pode levar de alguns dias a duas semanas, dependendo do método), o perfil já pode aparecer nas buscas. A posição dentro do bloco de resultado local melhora aos poucos, conforme o perfil acumula avaliação e mantém as informações atualizadas.",
      },
      {
        q: "Ter perfil no Google Meu Negócio substitui ter um site?",
        a: "Não. O perfil coloca você no mapa, mas o espaço ali é limitado ao que o Google permite mostrar. Um site é onde você controla o conteúdo, aparece também na busca orgânica geral e consegue captar cliente fora do raio imediato do mapa. Os dois funcionam melhor juntos.",
      },
    ],
  },
  {
    slug: "como-qualificar-leads-antes-whatsapp",
    titleTag: "Como Qualificar Leads pelo WhatsApp",
    metaDescription:
      "Como qualificar leads pelo WhatsApp: veja as perguntas que separam curioso de cliente pronto, antes de gastar seu tempo na conversa errada.",
    h1: "Como qualificar leads pelo WhatsApp antes de a conversa começar",
    excerpt:
      "Nem toda mensagem que chega no WhatsApp merece o mesmo tempo. Veja o que perguntar antes da conversa começar pra saber quem já está pronto pra fechar.",
    keyword: "qualificar leads pelo whatsapp",
    category: "Automação",
    date: "2026-08-12",
    readingTime: "5 min",
    body: [
      {
        type: "p",
        html: "Todo dono de negócio que atende pelo WhatsApp já viveu isso: a mensagem chega, você para o que está fazendo pra responder, troca cinco ou seis mensagens, e no fim descobre que a pessoa só queria saber o preço por curiosidade, mora longe demais pra ser atendida, ou nem sabia direito o que procurava. Esse tempo gasto não foi atendimento, foi triagem que você fez sem perceber. Qualificar leads pelo WhatsApp, ou melhor, antes de eles chegarem nele, é resolver essa triagem antes, sem gastar o seu tempo nela.",
      },
      { type: "h2", text: "O que é um lead qualificado, na prática" },
      {
        type: "p",
        html: "Lead qualificado não é sinônimo de cliente garantido, é alguém que já passou por um filtro mínimo: sabe o que quer, está na região que você atende e demonstrou um motivo real pra falar com você, não só curiosidade solta. Quando esse filtro não existe, todo mundo que manda mensagem cai na mesma fila, do curioso que nunca vai fechar ao cliente pronto pra contratar hoje, e sobra pra você descobrir quem é quem, mensagem por mensagem.",
      },
      { type: "h2", text: "Por que fazer essa triagem na mão custa caro" },
      {
        type: "p",
        html: "Cada pergunta que você faz pra entender se aquele contato vale a pena é tempo tirado de outro atendimento, de um serviço em andamento, ou do seu horário de descanso. E o custo não é só o seu tempo: enquanto você troca mensagem com alguém que nunca vai fechar, o cliente de verdade, que também mandou mensagem, fica esperando resposta, ou já foi atrás do concorrente. Já mostramos por aqui como <a href=\"/blog/tempo-resposta-whatsapp-vendas/\">o tempo de resposta no WhatsApp</a> pesa direto na venda, e a triagem manual é uma das coisas que mais atrasa essa resposta.",
      },
      { type: "h2", text: "O que perguntar antes da conversa chegar no WhatsApp" },
      {
        type: "p",
        html: "Três informações já resolvem a maior parte do filtro, e nenhuma delas exige uma conversa longa:",
      },
      {
        type: "ul",
        items: [
          "<strong>Qual serviço a pessoa procura</strong>, não só “quero um orçamento”. Isso já mostra se é algo que você atende ou não.",
          "<strong>Região ou bairro</strong>, pra saber de cara se está dentro da área que você realmente atende.",
          "<strong>Um sinal de intenção real</strong>, como prazo ou motivo do contato, que separa quem só está pesquisando de quem já quer resolver.",
        ],
      },
      {
        type: "p",
        html: "Com essas três respostas em mãos, você já sabe, antes de escrever a primeira palavra, se vale a pena entrar naquela conversa agora ou se ela pode esperar.",
      },
      {
        type: "quote",
        text: "Qualificar leads não é filtrar quem pode virar cliente. É filtrar quem já está pronto pra receber a sua atenção agora.",
      },
      { type: "h2", text: "Como fazer isso sem virar mais um trabalho seu" },
      {
        type: "p",
        html: "Fazer essas três perguntas manualmente, pra cada pessoa que aparece, é só trocar um tipo de trabalho por outro. O ponto é que esse filtro pode acontecer antes de qualquer coisa chegar no seu WhatsApp, sem você precisar perguntar nada. É exatamente esse o papel de um chatbot no site: ele recolhe serviço, região e intenção logo na primeira interação, e só te chama quando a conversa já está pronta pra você continuar. Já explicamos em detalhe <a href=\"/blog/chatbot-para-site-como-funciona/\">como funciona um chatbot para site</a> nesse processo.",
      },
      { type: "h2", text: "O que muda quando o lead chega pronto" },
      {
        type: "p",
        html: "Quando a conversa cai no seu WhatsApp já com essas respostas, você não perde tempo perguntando de novo o que a pessoa já disse. Você abre a mensagem sabendo o serviço, a região e o motivo do contato, e decide em segundos se aquilo é uma prioridade agora ou pode esperar um pouco. O tempo que sobra é tempo real de atendimento, não de triagem.",
      },
      {
        type: "p",
        html: "Se o seu site ou landing page já está no ar, esse fluxo de qualificação entra sem mexer no que já existe. Dá pra ver como funciona na página de <a href=\"/chatbot-para-site/\">chatbot para site</a>, ou chamar no WhatsApp pra tirar dúvida sobre o seu caso.",
      },
    ],
    faqs: [
      {
        q: "O que significa qualificar leads pelo WhatsApp?",
        a: "É filtrar, antes da conversa começar, quem já sabe o que quer, está na sua região de atendimento e demonstrou um motivo real de contato. Assim você já sabe, antes de responder, se vale a pena entrar naquela conversa agora.",
      },
      {
        q: "Quais informações são mais importantes pra qualificar um lead?",
        a: "Três já resolvem a maior parte: o serviço que a pessoa procura, a região ou bairro onde está, e um sinal de intenção real, como prazo ou motivo do contato, que separa curiosidade de necessidade.",
      },
      {
        q: "Dá pra qualificar lead sem contratar alguém pra isso?",
        a: "Dá. Um chatbot no site recolhe serviço, região e intenção antes de qualquer coisa chegar no WhatsApp, sem precisar de uma pessoa dedicada só a fazer essas perguntas.",
      },
      {
        q: "Como qualificar leads pelo WhatsApp reduz o tempo de resposta?",
        a: "Sim, porque você deixa de gastar tempo perguntando informação básica pra quem talvez nem feche negócio. O tempo que sobra vai pra quem já chegou pronto pra continuar a conversa.",
      },
    ],
  },
  {
    slug: "chatbot-ou-atendente-humano",
    titleTag: "Chatbot ou Atendente Humano: Qual Escolher",
    metaDescription:
      "Chatbot ou atendente humano: qual seu negócio precisa primeiro? Veja quando cada um faz sentido e como usar os dois juntos sem perder o toque humano.",
    h1: "Chatbot ou atendente humano: qual seu negócio precisa primeiro",
    excerpt:
      "Antes de contratar alguém só pra responder mensagem, vale entender o que um chatbot já resolve sozinho e em que ponto só uma pessoa de verdade dá conta.",
    keyword: "chatbot ou atendente humano",
    category: "Automação",
    date: "2026-08-05",
    readingTime: "5 min",
    body: [
      {
        type: "p",
        html: "Quando o volume de mensagem no WhatsApp e no site começa a pesar, a dúvida que surge é sempre a mesma: contrato alguém pra responder ou instalo um chatbot? Colocada assim, parece uma escolha entre duas opções concorrentes. Não é. São duas ferramentas que resolvem problemas diferentes, e entender qual vem primeiro no seu negócio evita tanto gastar com uma contratação que ainda não é necessária quanto perder venda por falta de gente na hora certa.",
      },
      { type: "h2", text: "O que o chatbot resolve sozinho" },
      {
        type: "p",
        html: "Um chatbot bem montado dá conta, sem ajuda de ninguém, das partes mais repetitivas do atendimento: responder as mesmas perguntas de sempre (preço, prazo, como funciona), recolher as informações que faltam pra montar um orçamento e garantir que ninguém fique sem resposta fora do horário comercial. Ele não cansa, não tira folga e não deixa passar o visitante que chegou de madrugada com uma dúvida real. Pra esse tipo de trabalho, uma pessoa contratada custaria muito mais do que resolve.",
      },
      { type: "h2", text: "O que só um atendente humano resolve" },
      {
        type: "p",
        html: "Tem uma parte da conversa que nenhum fluxo automático substitui: negociar preço, avaliar um caso fora do padrão, lidar com uma reclamação ou fechar um serviço de ticket mais alto, onde o cliente precisa sentir que está falando com alguém que entende do assunto. Quando o volume de mensagem cresce a ponto de o próprio dono não dar conta de responder todo mundo nesse nível, é sinal de que chegou a hora de trazer uma pessoa pra essa parte, não de trocar o chatbot por ela.",
      },
      { type: "h2", text: "Qual vem primeiro pro seu negócio" },
      {
        type: "p",
        html: "Se você ainda responde tudo sozinho e o problema é não conseguir estar disponível o tempo todo, o chatbot é o primeiro investimento que faz sentido: ele custa muito menos que uma contratação e resolve exatamente o gargalo que você tem agora, que é o tempo de resposta, não a falta de gente pra negociar. Já se o volume de conversa qualificada é tanto que mesmo com o chatbot filtrando o básico ainda sobra mais fechamento do que você consegue tocar sozinho, aí sim vale considerar contratar alguém, com o chatbot continuando a fazer a triagem antes de qualquer conversa chegar nessa pessoa.",
      },
      {
        type: "quote",
        text: "O chatbot não compete com um atendente humano. Ele decide quem, entre os dois, vai gastar tempo com o quê.",
      },
      { type: "h2", text: "Os dois juntos, não um ou outro" },
      {
        type: "p",
        html: "Na prática, a combinação mais comum pra negócio local é o chatbot cuidando do início (triagem, dúvida repetida, primeira resposta) e uma pessoa, seja o próprio dono ou um atendente contratado depois, entrando exatamente na hora que a conversa precisa de julgamento humano. Já explicamos em detalhe <a href=\"/blog/chatbot-para-site-como-funciona/\">como funciona um chatbot para site</a> nesse fluxo: ele não tira o atendimento humano de você, só garante que o lead ainda esteja ali, qualificado, quando alguém entrar pra fechar.",
      },
      {
        type: "p",
        html: "Se o seu site ou landing page já está no ar, o chatbot entra sem mexer no que já existe, e resolve o gargalo de tempo de resposta antes de qualquer decisão sobre contratar mais gente. Dá pra ver como funciona na página de <a href=\"/chatbot-para-site/\">chatbot para site</a>, ou chamar no WhatsApp pra tirar dúvida sobre o seu caso.",
      },
    ],
    faqs: [
      {
        q: "Chatbot substitui a necessidade de contratar um atendente?",
        a: "Depende do volume. Pra maioria dos negócios locais que ainda respondem tudo sozinhos, o chatbot resolve o gargalo real, que é o tempo de resposta. Só quando o volume de conversa qualificada supera o que uma pessoa consegue fechar sozinha é que vale contratar alguém, com o chatbot continuando a fazer a triagem antes.",
      },
      {
        q: "O que o chatbot não consegue resolver?",
        a: "Negociação de preço, avaliação de caso fora do padrão, reclamação e fechamento de serviço de ticket mais alto continuam precisando de uma pessoa. O chatbot cuida da triagem e da dúvida repetida, não da parte que exige julgamento humano.",
      },
      {
        q: "Devo começar pelo chatbot ou pela contratação de um atendente?",
        a: "Na maioria dos casos, pelo chatbot. Ele custa muito menos que uma contratação e resolve o problema mais comum de negócio local, que é não conseguir responder rápido o tempo todo. A contratação de alguém faz mais sentido quando já existe volume de fechamento maior do que uma pessoa dá conta.",
      },
      {
        q: "Dá pra ter chatbot e atendente humano ao mesmo tempo?",
        a: "Dá, e é a combinação mais comum. O chatbot cuida do início da conversa e passa pra pessoa, seja o dono ou um atendente contratado, exatamente na hora que o cliente precisa de negociação ou fechamento.",
      },
    ],
  },
  {
    slug: "tempo-resposta-whatsapp-vendas",
    titleTag: "Tempo de Resposta no WhatsApp e as Vendas",
    metaDescription:
      "Quanto tempo leva pra responder um cliente no WhatsApp? Veja por que a demora custa venda de verdade e como garantir resposta na hora, mesmo sem parar tudo.",
    h1: "Quanto tempo leva pra responder um cliente no WhatsApp (e por que isso custa vendas)",
    excerpt:
      "Enquanto você termina o que está fazendo pra responder, o cliente já mandou a mesma pergunta pro concorrente. Veja por que o tempo de resposta pesa mais do que parece.",
    keyword: "tempo de resposta no whatsapp",
    category: "Automação",
    date: "2026-07-29",
    readingTime: "5 min",
    body: [
      {
        type: "p",
        html: "Pensa numa cena comum: você está no meio de um atendimento, com a mão suja de massa, no meio de um serviço em outra casa, ou simplesmente almoçando, e chega uma mensagem nova no WhatsApp. Você vê a notificação, pensa “já já eu respondo” e segue o que estava fazendo. Vinte minutos depois, quando finalmente abre a conversa, ou a pessoa já mandou a mesma pergunta pro seu concorrente, ou simplesmente sumiu. Isso não é falta de sorte, é o tempo de resposta decidindo a venda antes mesmo de você entrar na conversa.",
      },
      { type: "h2", text: "Por que a demora custa venda, não só a mensagem" },
      {
        type: "p",
        html: "Quem manda mensagem pra um negócio local geralmente já está comparando duas ou três opções ao mesmo tempo. Não é um cliente fiel esperando pacientemente a sua resposta: é alguém decidindo, ali, quem vai atender primeiro. Enquanto sua mensagem fica com aquele relógio cinza de “enviada, mas não vista”, essa pessoa já está conversando com outro número. Não é falta de interesse no seu serviço, é o tempo que decide antes do preço e antes da qualidade.",
      },
      { type: "h2", text: "O que acontece enquanto você não responde" },
      {
        type: "p",
        html: "Não dá pra culpar ninguém por demorar: quem toca um negócio sozinho, ou com uma equipe pequena, está o tempo todo no meio de alguma outra coisa. Atendendo outro cliente, dirigindo, com as mãos ocupadas no serviço. O problema não é a vontade de responder rápido, é que responder rápido de verdade, o tempo todo, exigiria parar tudo sempre que o celular vibra, e isso não é sustentável nem realista.",
      },
      {
        type: "quote",
        text: "O cliente não está esperando você terminar o que está fazendo. Ele está decidindo, nesse exato momento, se você é confiável o suficiente pra continuar esperando.",
      },
      { type: "h2", text: "O tempo de resposta também é prova de confiança" },
      {
        type: "p",
        html: "Tem outro lado nisso que passa despercebido: a velocidade da resposta é um sinal, pro cliente, de como vai ser trabalhar com você. Se demora horas pra responder uma pergunta simples antes de fechar, a pessoa já imagina como vai ser depois, quando surgir uma dúvida no meio do serviço. Resposta rápida não é só sobre não perder o lead: é sobre parecer um negócio organizado, que dá atenção, antes mesmo da primeira palavra sobre preço.",
      },
      { type: "h2", text: "Como resolver isso sem contratar alguém só pra responder mensagem" },
      {
        type: "p",
        html: "Contratar uma pessoa só pra ficar de olho no WhatsApp o dia inteiro não faz sentido pra maioria dos negócios locais, o custo não fecha a conta. O caminho mais realista é deixar que a primeira resposta aconteça sozinha, sem depender de você estar livre naquele segundo. É exatamente esse o papel de um <a href=\"/blog/chatbot-para-site-como-funciona/\">chatbot para site</a>: ele recebe o visitante assim que ele chega, responde o que dá pra responder na hora e só te chama no WhatsApp quando a conversa já está pronta pra você continuar. A demora na primeira resposta deixa de existir, mesmo com você ocupado no meio de outro atendimento.",
      },
      {
        type: "p",
        html: "Se o seu site ou landing page já está no ar, esse fluxo entra sem mexer no que já existe, e passa a segurar o cliente enquanto você não pode responder na hora. Dá pra ver como funciona na página de <a href=\"/chatbot-para-site/\">chatbot para site</a>, ou chamar no WhatsApp pra tirar dúvida antes.",
      },
    ],
    faqs: [
      {
        q: "Qual o tempo de resposta ideal no WhatsApp?",
        a: "Quanto mais rápido, melhor, porque quem manda mensagem pra um negócio local costuma estar comparando outras opções ao mesmo tempo. Não existe um número mágico de minutos: o que importa é que a pessoa não fique esperando sem nenhuma resposta enquanto decide pra quem vai dar preferência.",
      },
      {
        q: "Por que demorar pra responder faz o cliente desistir?",
        a: "Porque quem procura um serviço geralmente está decidindo entre duas ou três opções na mesma hora. Enquanto sua mensagem continua sem resposta, o concorrente que respondeu primeiro já está adiantado na conversa.",
      },
      {
        q: "Preciso contratar alguém só pra responder mensagem rápido?",
        a: "Não precisa. Pra maioria dos negócios locais o custo de ter uma pessoa dedicada só a isso não fecha a conta. Um chatbot no site resolve a primeira resposta sozinho e só te chama quando a conversa já está pronta pra você continuar.",
      },
      {
        q: "O tempo de resposta influencia mesmo a decisão de compra?",
        a: "Sim. Além de evitar que o cliente vá pro concorrente, uma resposta rápida também passa a impressão de um negócio organizado, o que pesa na confiança antes mesmo de falar de preço.",
      },
    ],
  },
  {
    slug: "chatbot-para-site-como-funciona",
    titleTag: "Como Funciona um Chatbot para Site",
    metaDescription:
      "Como funciona um chatbot para site: ele responde o visitante na hora, qualifica quem tem interesse real e manda a conversa pronta pro seu WhatsApp.",
    h1: "Como funciona um chatbot para site (e por que seu negócio precisa de um)",
    excerpt:
      "O visitante chega no seu site às 23h com uma dúvida real e some porque ninguém responde. Veja como funciona um chatbot para site, sem tirar o atendimento humano de você.",
    // Intenção informacional (quem quer entender). A intenção comercial
    // ("chatbot para site", quem quer contratar) é da página /chatbot-para-site/.
    keyword: "como funciona um chatbot para site",
    category: "Automação",
    date: "2026-07-22",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "Todo site recebe visita fora do horário comercial. A pessoa entra às 23h, no domingo, na hora do almoço, com uma dúvida simples e uma vontade real de fechar negócio, e não encontra ninguém pra responder. Ela não deixa mensagem, não liga depois: ela sai e procura o próximo resultado do Google. É exatamente esse buraco que um chatbot para site existe pra fechar.",
      },
      { type: "h2", text: "O que é um chatbot para site, na prática" },
      {
        type: "p",
        html: "Esquece a ideia de robô genérico respondendo qualquer coisa. Um chatbot para site bem montado é um fluxo de perguntas e respostas definido pro seu negócio: ele entende o que o visitante quer, responde as dúvidas mais comuns (preço, prazo, como funciona) e recolhe as informações que você precisa antes de qualquer conversa humana começar. Não é inteligência artificial genérica tentando adivinhar: é um roteiro pensado pro seu serviço, instalado direto no seu site.",
      },
      { type: "h2", text: "Como funciona um chatbot para site, por trás dos panos" },
      {
        type: "p",
        html: "O visitante clica no ícone de conversa no canto do site e o chatbot puxa a primeira pergunta: o que ele procura, qual serviço, às vezes a região onde está. Conforme ele responde, o fluxo vai se ajustando: se a pessoa quer um orçamento, o bot já pergunta o que falta pra montar esse orçamento; se é uma dúvida simples, ele resolve ali mesmo. No fim do fluxo, a conversa (já com contexto) é direcionada pro seu WhatsApp, pronta pra você continuar sem precisar perguntar tudo de novo.",
      },
      { type: "h2", text: "Por que seu negócio precisa de um" },
      {
        type: "p",
        html: "Três coisas acontecem ao mesmo tempo quando o chatbot entra no ar:",
      },
      {
        type: "ul",
        items: [
          "<strong>Nenhum lead esfria fora do horário.</strong> Enquanto você dorme ou está atendendo outro cliente, o site continua respondendo, e o visitante que chegou de madrugada não vai embora sem resposta.",
          "<strong>Menos tempo gasto em pergunta repetida.</strong> Preço, prazo, como funciona: são sempre as mesmas dúvidas. O bot resolve isso de forma automática, e você entra só na parte que importa.",
          "<strong>O lead chega mais pronto.</strong> Quando a conversa cai no seu WhatsApp, você já sabe o que a pessoa quer e o que ela respondeu, não começa do zero.",
        ],
      },
      {
        type: "quote",
        text: "O chatbot não substitui a sua venda. Ele garante que o lead ainda esteja lá quando você chegar pra fechar.",
      },
      { type: "h2", text: "Chatbot não substitui atendimento humano" },
      {
        type: "p",
        html: "É natural desconfiar: será que o cliente não vai sentir falta de falar com uma pessoa de verdade? A resposta é que o bot cuida só do começo (triagem e dúvida repetida) e passa pra você exatamente na hora que a conversa precisa de julgamento humano, de negociação, de fechar o serviço. Ninguém compra um serviço de ticket mais alto conversando só com um bot até o fim; o que ele faz é garantir que a pessoa não desista antes de chegar em você. Se ficou na dúvida sobre quando vale contratar alguém pra essa parte, veja <a href=\"/blog/chatbot-ou-atendente-humano/\">chatbot ou atendente humano: qual seu negócio precisa primeiro</a>.",
      },
      { type: "h2", text: "Onde o chatbot funciona" },
      {
        type: "p",
        html: "Faz sentido ter o chatbot ativo tanto no site quanto no Instagram, já que boa parte do contato de negócio local acontece pelos dois canais. O fluxo se adapta pro formato de cada um, mas a lógica é a mesma: responder rápido, entender o que a pessoa quer e te entregar o lead já qualificado.",
      },
      { type: "h2", text: "Como colocar isso no seu site" },
      {
        type: "p",
        html: "Se o seu site ou landing page já está no ar, o chatbot entra sem precisar mexer no que já existe. A EngeTech Reis monta o fluxo pro seu tipo de negócio, instala e deixa rodando, e você só recebe o lead qualificado no WhatsApp. Dá pra ver os detalhes na página de <a href=\"/chatbot-para-site/\">chatbot para site</a>, e se quiser tirar dúvida antes, é só chamar no WhatsApp.",
      },
    ],
    faqs: [
      {
        q: "O chatbot substitui o atendimento humano?",
        a: "Não. Ele cuida do começo, triagem e dúvida repetida, e passa pra você exatamente na hora que a conversa precisa de negociação ou julgamento humano. Ninguém fecha um serviço de ticket mais alto só conversando com um bot até o fim.",
      },
      {
        q: "O chatbot responde fora do horário comercial?",
        a: "Sim. Ele fica ativo 24 horas, então o visitante que chega de madrugada ou no domingo recebe resposta na hora, em vez de sair e procurar o próximo resultado do Google.",
      },
      {
        q: "Preciso ter site pronto pra ter um chatbot?",
        a: "Não é obrigatório. Se o seu site ou landing page já está no ar, o chatbot entra sem precisar mexer no que já existe. Se você ainda não tem nenhum dos dois, a EngeTech Reis monta os dois juntos.",
      },
      {
        q: "O chatbot funciona no Instagram também?",
        a: "Sim, com o mesmo fluxo. Faz sentido ter o chatbot ativo nos dois canais, já que boa parte do contato de negócio local acontece tanto pelo site quanto pelo Instagram.",
      },
    ],
  },
  {
    slug: "site-para-negocio-local-rio-de-janeiro",
    titleTag: "SEO Local: Por que Específico Rankeia Mais",
    metaDescription:
      "SEO local na prática: por que um site específico pro seu bairro e nicho rankeia mais que um genérico, e como aparecer no Google na sua região.",
    h1: "SEO local: por que um site específico rankeia mais que um genérico",
    excerpt:
      "Um site genérico compete contra o Brasil inteiro. Um site pensado pro seu bairro e pro seu nicho compete contra muito menos gente, e ganha mais fácil.",
    // Intenção informacional. A intenção comercial com geo ("criar landing page
    // profissional rio de janeiro") é das páginas de serviço, não deste post.
    keyword: "seo local para pequenos negócios",
    category: "SEO local",
    date: "2026-07-15",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "SEO local é o que faz um negócio aparecer no Google pra quem procura perto dele, e tem um erro que quase todo mundo comete sem perceber: pedir um site igual ao de qualquer empresa do Brasil, em vez de um site pensado pro próprio bairro e pro próprio nicho. Um site bonito, com texto genérico sobre “qualidade” e “compromisso”, que poderia ser de uma clínica em São Paulo, de um eletricista em Salvador ou de uma joalheria em Curitiba. O problema não é a estética: é que esse site entra numa disputa que ele não tem como vencer.",
      },
      { type: "h2", text: "O site genérico compete contra o Brasil inteiro" },
      {
        type: "p",
        html: "Quando o seu site fala só de “site profissional” ou “quanto custa um site”, ele está competindo pela atenção do Google contra qualquer agência, freelancer ou empresa do país inteiro que também fala sobre isso. É uma briga gigante, e quem ganha normalmente é quem tem mais anos de domínio, mais conteúdo publicado e mais orçamento de anúncio. Um negócio pequeno começando agora não tem chance nessa disputa, não porque o produto seja pior, mas porque a arena é errada.",
      },
      { type: "h2", text: "Um site com SEO local compete contra muito menos gente" },
      {
        type: "p",
        html: "Agora troca a pergunta: em vez de disputar um termo genérico, um site pensado pro bairro e pro nicho do dono disputa algo como “clínica de estética na Barra da Tijuca” ou “eletricista em Bangu”. O grupo de concorrentes reais nessa busca é uma fração do primeiro grupo, geralmente só quem também atende ali perto. É muito mais fácil aparecer entre cinco negócios da região do que entre cinco mil do Brasil todo.",
      },
      {
        type: "quote",
        text: "Genérico compete com o país inteiro. Específico compete só com quem está no seu bairro e no seu nicho. É aí que dá pra ganhar.",
      },
      { type: "h2", text: "Especificidade não é só sobre ranquear, é sobre quem chega" },
      {
        type: "p",
        html: "Tem outra vantagem que passa despercebida: quem chega através de uma busca específica já vem mais qualificado. Uma pessoa que pesquisa “clínica de estética facial em Trindade” já sabe o que quer e onde está: é um contato muito mais próximo de fechar do que alguém que caiu numa página genérica vinda de uma busca ampla. Site local não traz só mais visita, traz visita que converte melhor.",
      },
      { type: "h2", text: "O que muda na prática entre os dois" },
      {
        type: "p",
        html: "A diferença não está em ter ou não ter um site bonito. Está em decisões concretas de conteúdo e estrutura:",
      },
      {
        type: "ul",
        items: [
          "<strong>Bairro e região no texto, não só no rodapé.</strong> Um site genérico cita a cidade uma vez, no endereço. Um site local menciona o bairro e a região de atendimento nos lugares certos, do jeito que a pessoa realmente pesquisa.",
          "<strong>Linguagem do nicho, não termo guarda-chuva.</strong> Uma clínica de estética, um eletricista e uma joalheria não competem pela mesma palavra-chave, mesmo que os três só peçam “um site”. Cada um precisa do vocabulário e da estrutura do próprio nicho.",
          "<strong>Ficha do <a href=\"/blog/google-meu-negocio-guia-completo/\">Google Meu Negócio</a> conectada ao site.</strong> Presença local de verdade junta as duas pontas: o site que o Google lê a fundo e a ficha que aparece no mapa. Uma sem a outra deixa buraco na busca.",
          "<strong>Prova social da região.</strong> Cliente do seu bairro confia mais em quem já atendeu gente do seu bairro. Isso também é um sinal de especificidade que o site genérico não tem como mostrar.",
        ],
      },
      { type: "h2", text: "Exemplos rápidos de como isso muda por nicho" },
      {
        type: "p",
        html: "Uma <strong>clínica de estética</strong> não compete só como “clínica de estética”, compete como clínica de estética do bairro dela, com os procedimentos específicos que oferece. Um <strong>eletricista</strong> ranqueia melhor quando o site fala da região que atende e dos serviços exatos (padrão de entrada, quadro elétrico, instalação residencial), não só “serviços elétricos”. Uma <strong>joalheria</strong> ganha buscas de quem procura peça específica na cidade dela, não peças genéricas concorrendo com lojas online do Brasil inteiro. São mundos diferentes, e cada um pede um site pensado pro próprio caso.",
      },
      { type: "h2", text: "Por que isso é diferente de “ter um site bom”" },
      {
        type: "p",
        html: "Já falamos aqui sobre <a href=\"/blog/por-que-meu-negocio-nao-aparece-no-google/\">os motivos de um negócio não aparecer no Google</a> e sobre <a href=\"/blog/quanto-custa-um-site-profissional/\">quanto custa um site profissional</a>. Este ponto é outro: mesmo um site tecnicamente bem feito, rápido e com SEO on-page correto, ainda perde pra um concorrente pior se esse concorrente for mais específico pro bairro e pro nicho da busca. Especificidade não substitui qualidade técnica, ela decide quem vence quando a qualidade técnica já está empatada.",
      },
      { type: "h2", text: "Como aplicar isso no seu negócio" },
      {
        type: "p",
        html: "Se você está criando um site do zero ou revisando um que já existe, comece perguntando: alguém de fora do meu bairro, lendo este texto, saberia que negócio é este e onde ele fica? Se a resposta for “não dá pra saber”, o site ainda está no modo genérico. Uma <a href=\"/criar-landing-page/\">landing page</a> ou um <a href=\"/site-institucional/\">site institucional</a> bem estruturados já nascem pensando nisso: bairro, região e nicho fazendo parte do texto, não só do endereço no rodapé.",
      },
      {
        type: "p",
        html: "Na EngeTech Reis a gente trabalha assim desde o início: cada site é desenhado pro nicho e pra região do cliente, sem template genérico e sem texto que serviria pra qualquer empresa do Brasil. Se quiser ver isso aplicado ao seu negócio, é só chamar no WhatsApp.",
      },
    ],
    faqs: [
      {
        q: "Um site local rankeia melhor que um site genérico?",
        a: "Sim, na maioria dos casos. Um site genérico compete pela atenção do Google contra qualquer negócio do Brasil que fala do mesmo assunto. Um site pensado pro bairro e pro nicho disputa um grupo muito menor, geralmente só quem também atende naquela região.",
      },
      {
        q: "Preciso citar meu bairro no site pra ranquear localmente?",
        a: "Sim. O bairro e a região de atendimento precisam aparecer no texto das páginas certas, não só uma vez no endereço do rodapé, do jeito que a pessoa realmente pesquisa.",
      },
      {
        q: "Site local substitui o Perfil da Empresa no Google?",
        a: "Não, os dois se complementam. O Perfil da Empresa (antigo Google Meu Negócio) faz você aparecer no mapa. O site é o que o Google lê a fundo pra entender do que se trata o seu negócio. Uma presença local completa junta as duas pontas.",
      },
      {
        q: "Essa lógica de especificidade vale pra qualquer nicho?",
        a: "Sim. Muda só o que entra no texto: uma clínica de estética fala do bairro e dos procedimentos que oferece, um eletricista fala da região e dos serviços exatos, uma joalheria fala das peças específicas da loja. A lógica de ser específico é a mesma pros três.",
      },
    ],
  },
  {
    slug: "template-pronto-ou-site-sob-medida",
    titleTag: "Template Pronto ou Site Personalizado?",
    metaDescription:
      "Template pronto ou site personalizado: qual vale mais a pena? Veja a diferença real, o custo escondido do template e como reconhecer cada um antes de fechar.",
    h1: "Template pronto ou site personalizado: qual vale mais a pena",
    excerpt:
      "O template é mais barato e mais rápido, e por isso mesmo tem armadilha. A diferença real pro seu negócio e como saber o que estão te vendendo.",
    keyword: "template pronto ou site personalizado",
    category: "Decisão",
    date: "2026-07-06",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "Quando você pede um orçamento de site, existe uma diferença enorme por trás do mesmo preço: o profissional pode entregar um template pronto (um tema comprado e adaptado) ou um site personalizado, também chamado de site sob medida (desenhado do zero pro seu negócio). Os dois “funcionam”, mas resolvem coisas diferentes, e o barato do template às vezes cobra a conta depois.",
      },
      { type: "h2", text: "O que é template pronto" },
      {
        type: "p",
        html: "Um template é um layout genérico, feito pra servir a milhares de negócios ao mesmo tempo. O profissional troca as cores, coloca seu logo e seus textos, e publica. É rápido e barato justamente porque o trabalho de design já foi feito uma vez e é revendido pra todo mundo. O problema aparece no que ele não resolve.",
      },
      { type: "h2", text: "O que é site personalizado (ou sob medida)" },
      {
        type: "p",
        html: "Um site personalizado é desenhado a partir do seu negócio: o nicho, o público, a região, o que te diferencia. Paleta, tipografia e estrutura são escolhidas pra aquele caso, não herdadas de um tema. Leva mais tempo e custa mais porque envolve criação de verdade, e é isso que faz o site ter a cara do seu negócio, não a cara de site pronto.",
      },
      { type: "h2", text: "O custo escondido do template" },
      {
        type: "p",
        html: "O template resolve o “ter um site”, mas cobra em outros lugares:",
      },
      {
        type: "ul",
        items: [
          "<strong>Cara de igual.</strong> Milhares de negócios usam o mesmo tema. O visitante sente que já viu aquilo, e isso derruba a credibilidade sem ele saber explicar por quê.",
          "<strong>Peso e lentidão.</strong> Temas genéricos carregam recursos que você não usa. Site pesado abre devagar, e o Google rebaixa página lenta.",
          "<strong>SEO limitado.</strong> Muito template vem com estrutura engessada, difícil de otimizar de verdade pra busca local.",
          "<strong>Amarra na plataforma.</strong> Vários templates prendem você num construtor pago mensal: parou de pagar, o site sai do ar.",
        ],
      },
      {
        type: "quote",
        text: "Template não é errado, é raso. Ele te coloca no ar, mas não te faz diferente de mais mil negócios que abriram o mesmo tema.",
      },
      { type: "h2", text: "Quando o template até serve" },
      {
        type: "p",
        html: "Sendo justo: se você só precisa de uma presença provisória, tem orçamento muito curto e não depende do site pra vender, um template resolve o mínimo. Ele é melhor do que não ter nada. Só não espere que ele te destaque da concorrência nem que ranqueie sozinho no Google.",
      },
      { type: "h2", text: "Como saber o que estão te vendendo" },
      {
        type: "p",
        html: "Antes de fechar, pergunte direto: “o design é feito do zero pro meu negócio ou é um tema adaptado?”. Se a resposta enrolar, provavelmente é template. Outros sinais: <a href=\"/blog/quanto-tempo-demora-construir-um-site/\">prazos de poucas horas</a>, preço muito abaixo do mercado e portfólios onde todos os sites têm a mesma estrutura mudando só a cor.",
      },
      {
        type: "p",
        html: "Na EngeTech Reis, todo projeto é sob medida, nada de tema comprado. A gente estuda o negócio e desenha a identidade pra aquele caso, com <a href=\"/blog/por-que-meu-negocio-nao-aparece-no-google/\">SEO e velocidade</a> desde o início. Se quiser comparar com o que te ofereceram, o <a href=\"/blog/quanto-custa-um-site-profissional/\">artigo sobre preço</a> ajuda a enxergar onde está a diferença.",
      },
    ],
    faqs: [
      {
        q: "Template pronto é sempre mais barato que site personalizado?",
        a: "No orçamento inicial, sim, quase sempre. Mas o template cobra depois em outros lugares: cara de igual a milhares de outros sites, mais lentidão, SEO mais limitado e, em muitos casos, amarra num construtor pago mensal.",
      },
      {
        q: "Quando vale a pena usar um template pronto?",
        a: "Quando você só precisa de uma presença provisória, tem orçamento bem curto e não depende do site pra vender. Ele resolve o mínimo e é melhor do que não ter nada, mas não espere que ele te destaque da concorrência.",
      },
      {
        q: "Como sei se estão me vendendo um template disfarçado de projeto sob medida?",
        a: "Pergunte direto se o design é feito do zero pro seu negócio ou é um tema adaptado. Prazo de poucas horas, preço muito abaixo do mercado e portfólio onde todos os sites têm a mesma estrutura mudando só a cor são sinais de template.",
      },
      {
        q: "Site personalizado demora mais pra ficar pronto?",
        a: "Geralmente sim, porque envolve design e identidade criados do zero pro seu negócio, não um tema já pronto sendo adaptado. Em troca, o resultado tem a cara do seu negócio, não a cara de site genérico.",
      },
    ],
  },
  {
    slug: "so-instagram-nao-basta-negocio-precisa-de-site",
    titleTag: "Preciso de um Site se já Tenho Instagram?",
    metaDescription:
      "Preciso de um site se já tenho Instagram? Entenda por que o perfil não substitui um site próprio e o que você perde na busca do Google sem ter um.",
    h1: "Preciso de um site se já tenho Instagram?",
    excerpt:
      "O Instagram é aluguel: você constrói audiência num terreno que não é seu. Por que um site próprio protege o seu negócio e traz cliente que a rede não traz.",
    keyword: "preciso de um site se já tenho instagram",
    category: "Presença digital",
    date: "2026-07-06",
    readingTime: "5 min",
    body: [
      {
        type: "p",
        html: "“Preciso de um site se já tenho Instagram?” é a dúvida de quase todo negócio local que já tem perfil ativo e movimento nas redes. A resposta curta é sim, e não porque o Instagram seja ruim. Muito negócio vive 100% na rede e por um tempo parece suficiente. Mas depender só dela é construir a sua casa num terreno alugado: no dia em que o dono muda as regras, você perde o que levou anos pra montar. Um site próprio não substitui o Instagram, ele resolve o que a rede não resolve.",
      },
      { type: "h2", text: "1. O Instagram é aluguel, o site é seu" },
      {
        type: "p",
        html: "Seus seguidores, seu conteúdo, seu alcance: nada disso é seu de verdade. A plataforma muda o algoritmo, derruba o alcance orgânico, bloqueia ou suspende contas, e você não tem para onde correr. Um site é o único endereço digital que você controla de ponta a ponta. É a base; a rede social é o complemento.",
      },
      { type: "h2", text: "2. Quem procura no Google não te acha no Instagram" },
      {
        type: "p",
        html: "A pessoa que quer contratar agora não abre o Instagram pra pesquisar “eletricista perto de mim” ou “clínica de estética no meu bairro”. Ela pesquisa no Google. E o Google mal enxerga o que está dentro do Instagram, então você fica de fora dessa busca inteira, que é justamente onde está o cliente com intenção de compra.",
      },
      {
        type: "quote",
        text: "No Instagram você fala com quem já te segue. No Google você é encontrado por quem ainda não te conhece e já quer comprar.",
      },
      { type: "h2", text: "3. Rede social não passa a mesma credibilidade" },
      {
        type: "p",
        html: "Um perfil qualquer um cria em cinco minutos. Um site próprio, com domínio, identidade e informação organizada, passa uma seriedade que o perfil não passa, principalmente em serviço de ticket mais alto, onde o cliente pesquisa e desconfia antes de fechar. O site é o que separa “negócio de verdade” de “mais um perfil”.",
      },
      { type: "h2", text: "4. O site trabalha 24h, sem você postar" },
      {
        type: "p",
        html: "No Instagram, parou de postar, sumiu. O site continua aparecendo no Google e recebendo visita mesmo enquanto você atende, dorme ou tira férias. Ele não depende de você alimentar todo dia pra seguir trazendo contato. É o ativo que trabalha sozinho.",
      },
      { type: "h2", text: "O ideal é os dois juntos" },
      {
        type: "p",
        html: "Isso não é Instagram contra site. O melhor cenário é a rede atraindo e engajando, e o site sendo o destino que converte e que o Google encontra. Fazer um site pro seu negócio, mesmo já tendo Instagram ativo, não substitui o perfil, complementa ele. Dá pra começar simples: uma <a href=\"/criar-landing-page/\">landing page</a> já resolve a maioria dos casos e coloca você na busca. Se ficou na dúvida entre página única e site completo, veja <a href=\"/blog/landing-page-ou-site-institucional/\">landing page ou site institucional</a>, e quando quiser, é só chamar no WhatsApp.",
      },
    ],
    faqs: [
      {
        q: "Preciso fazer um site mesmo já tendo Instagram ativo?",
        a: "Sim, se você quer ser encontrado por quem ainda não te conhece. O Instagram funciona bem pra quem já te segue, mas quem pesquisa o serviço no Google não cai no seu perfil. O site cobre essa parte que a rede não alcança.",
      },
      {
        q: "O Google indexa o conteúdo do Instagram?",
        a: "Muito pouco. Quem pesquisa “eletricista perto de mim” ou “clínica de estética no meu bairro” no Google dificilmente encontra um perfil do Instagram nos primeiros resultados, encontra quem tem uma página própria que o Google consegue ler.",
      },
      {
        q: "Dá pra ter só Instagram e nenhum site?",
        a: "Dá, mas você fica de fora da busca de quem já quer comprar e ainda não sabe que você existe, que costuma ser o cliente com intenção de compra mais forte. E fica dependendo de uma plataforma que pode mudar as regras a qualquer momento.",
      },
      {
        q: "É melhor ter site ou continuar só no Instagram?",
        a: "Não é uma escolha entre os dois. O cenário ideal é a rede atraindo e engajando quem já te segue, e o site sendo o destino que converte e que o Google encontra pra quem ainda não te conhece.",
      },
    ],
  },
  {
    slug: "landing-page-ou-site-institucional",
    titleTag: "Landing Page ou Site Institucional?",
    metaDescription:
      "Landing page ou site institucional: qual o seu negócio precisa? Entenda a diferença, quando usar cada um e como não pagar pelo que não vai usar.",
    h1: "Landing page ou site institucional: qual o seu negócio precisa",
    excerpt:
      "A diferença real entre os dois, quando cada um faz sentido pro seu momento e por que escolher errado custa dinheiro, de um jeito ou de outro.",
    keyword: "landing page ou site institucional",
    category: "Decisão",
    date: "2026-07-06",
    readingTime: "6 min",
    body: [
      {
        type: "p",
        html: "Na hora de fechar um site, quase todo mundo trava na mesma dúvida: preciso de uma landing page ou de um site institucional com várias páginas? Os dois têm preços diferentes e servem pra coisas diferentes, e escolher pelo motivo errado é o jeito mais comum de gastar demais ou de ficar aquém do que o negócio precisa. Vamos separar isso de forma prática.",
      },
      { type: "h2", text: "O que é cada um" },
      {
        type: "p",
        html: "Uma <strong>landing page</strong> é uma página única, com um único objetivo: levar o visitante a uma ação (chamar no WhatsApp, pedir orçamento, agendar). Tudo nela conduz pra esse destino, sem menu com dez caminhos pra distrair. É rápida de fazer, barata e altamente focada em conversão.",
      },
      {
        type: "p",
        html: "Um <strong>site institucional</strong> tem várias páginas: início, sobre, serviços, portfólio, contato, às vezes blog. Ele existe pra apresentar o negócio por completo, passar credibilidade e cobrir mais assuntos. É maior, custa mais e faz sentido quando há bastante coisa pra mostrar.",
      },
      { type: "h2", text: "Quando a landing page é o suficiente" },
      {
        type: "p",
        html: "Na maioria dos negócios locais de serviço, uma landing page bem feita resolve. Ela é ideal quando:",
      },
      {
        type: "ul",
        items: [
          "Você oferece um serviço principal e quer que a pessoa entre em contato: eletricista, esteticista, corretor, prestador em geral.",
          "Seu objetivo é gerar contato (lead), não explicar uma estrutura grande de empresa.",
          "Você vai rodar anúncio: uma página única e focada converte melhor o clique pago.",
          "Você está começando e quer presença profissional no Google sem gastar com o que ainda não vai usar.",
        ],
      },
      {
        type: "quote",
        text: "Página a mais que ninguém abre não passa credibilidade, só encarece o projeto e dilui o caminho até o contato.",
      },
      { type: "h2", text: "Quando vale o site institucional" },
      {
        type: "p",
        html: "O site com várias páginas passa a compensar quando o negócio realmente tem mais a mostrar:",
      },
      {
        type: "ul",
        items: [
          "Você tem vários serviços distintos, cada um merecendo sua própria página (bom também pra SEO, uma página por termo de busca).",
          "Precisa de um portfólio ou catálogo com muitos itens: obras, produtos, projetos.",
          "A credibilidade da sua venda depende de contexto: história da empresa, equipe, certificações, cases.",
          "Vai manter um blog pra atrair busca orgânica ao longo do tempo.",
        ],
      },
      { type: "h2", text: "O erro que custa dos dois lados" },
      {
        type: "p",
        html: "Escolher errado tem custo nas duas direções. Contratar um site institucional grande quando uma landing page bastava é pagar (e esperar) por páginas que ninguém vai abrir. Já espremer um negócio cheio de serviços numa página só é deixar busca e credibilidade na mesa. A pergunta certa não é “qual é mais completo?”, e sim “qual resolve o meu momento?”.",
      },
      {
        type: "p",
        html: "E tem uma boa notícia: começar por uma landing page não fecha portas. Dá pra iniciar focado na conversão e evoluir pra um site institucional quando o negócio pedir, sem jogar fora o que já foi feito.",
      },
      { type: "h2", text: "Como decidir em uma frase" },
      {
        type: "p",
        html: "Se o seu objetivo agora é <strong>fazer o cliente entrar em contato</strong>, comece por uma <a href=\"/criar-landing-page/\">landing page</a>. Se você precisa <strong>apresentar um negócio com várias frentes e construir autoridade</strong>, o <a href=\"/site-institucional/\">site institucional</a> é o caminho. Na dúvida entre os dois, a landing page quase sempre é o começo mais inteligente, e mais barato.",
      },
      {
        type: "p",
        html: "Quer ver quanto fica cada opção pro seu caso? O <a href=\"/blog/quanto-custa-um-site-profissional/\">artigo sobre preço de site</a> abre a faixa real, e é só chamar no WhatsApp que a gente te ajuda a escolher sem empurrar o que você não precisa.",
      },
    ],
    faqs: [
      {
        q: "Uma landing page é mais barata que um site institucional?",
        a: "Sim. A landing page é uma página única, mais rápida de produzir, então custa menos. O site institucional tem várias páginas e profundidade, e por isso custa mais.",
      },
      {
        q: "Dá pra começar com landing page e depois migrar pra um site institucional?",
        a: "Sim. Começar por uma landing page não fecha portas: dá pra iniciar focado na conversão e evoluir pra um site institucional quando o negócio pedir, sem jogar fora o que já foi feito.",
      },
      {
        q: "Landing page aparece no Google mesmo sendo uma página só?",
        a: "Sim, desde que seja construída com boas práticas de SEO técnico: títulos, estrutura, velocidade e dados estruturados. Uma página única bem feita é indexada e encontrada normalmente por quem busca o serviço.",
      },
      {
        q: "Quando o site institucional vale mais a pena que a landing page?",
        a: "Quando você tem vários serviços distintos que merecem página própria, precisa de um portfólio ou catálogo com muitos itens, sua venda depende de contexto (história, equipe, certificações) ou você vai manter um blog pra atrair busca orgânica.",
      },
    ],
  },
  {
    slug: "por-que-meu-negocio-nao-aparece-no-google",
    titleTag: "Por que minha Empresa não Aparece no Google",
    metaDescription:
      "Sua empresa não aparece no Google? Veja por que isso acontece e o passo a passo pra ser encontrado por quem procura seu serviço na região.",
    h1: "Por que minha empresa não aparece no Google (e como resolver)",
    excerpt:
      "Os motivos que fazem uma empresa local sumir da busca: só ter Instagram, ter site mas não aparecer, ficha sem cuidado. O que fazer, em ordem, pra aparecer.",
    keyword: "minha empresa não aparece no google",
    category: "Presença no Google",
    date: "2026-07-06",
    readingTime: "7 min",
    body: [
      {
        type: "p",
        html: "Você pesquisa o nome do seu serviço no Google, some pra segunda página e não se acha em lugar nenhum. O concorrente da esquina está lá em cima. Não é azar nem sorte de algoritmo, é a soma de alguns fatores que dá pra corrigir um a um. Se você pesquisou “porque minha empresa não aparece no Google”, a resposta quase sempre está em um destes cinco pontos. Aqui estão os motivos mais comuns de uma empresa local não aparecer na busca, e o que fazer em cada caso.",
      },
      { type: "h2", text: "1. Você só tem Instagram (e o Google mal enxerga isso)" },
      {
        type: "p",
        html: "O Instagram é ótimo pra quem já te segue, mas ele é uma caixa fechada: o Google indexa muito pouco do que acontece lá dentro. Quem pesquisa “eletricista no meu bairro” ou “clínica de estética perto de mim” não cai no seu perfil, cai em quem tem uma página própria que o Google consegue ler. Sem um endereço seu na web, sua empresa fica fora dessa busca inteira.",
      },
      {
        type: "p",
        html: "A solução é ter um site ou uma <a href=\"/criar-landing-page/\">landing page</a> própria: um lugar que o Google lê, entende do que se trata e mostra pra quem procura. O Instagram continua sendo seu, só deixa de ser sua única porta de entrada.",
      },
      { type: "h2", text: "2. Seu site existe, mas a empresa não aparece mesmo assim" },
      {
        type: "p",
        html: "Ter site não é o mesmo que aparecer no Google. É a dúvida mais comum de quem já investiu numa página e mesmo assim não se acha: “meu site está no ar, por que ele não aparece?”. Muita página está publicada mas foi montada sem a base técnica que a busca precisa: títulos e descrições vagos, nenhum dado estruturado dizendo que você é uma empresa local, carregamento lento. O Google até encontra a página, mas não entende o suficiente sobre ela pra te colocar na frente.",
      },
      {
        type: "p",
        html: "Isso é o que se chama de SEO on-page, e é justamente o que separa um site “no ar” de um site que trabalha por você. Se o seu foi feito num construtor genérico ou por quem não cuidou disso, provavelmente é aqui que ele está perdendo. Se o site foi publicado há poucos dias, pode ser só questão de tempo: veja <a href=\"/blog/site-novo-nao-aparece-no-google-quanto-tempo/\">quanto tempo um site novo leva pra aparecer no Google</a>. Vale checar também o caso mais básico: às vezes o site simplesmente <a href=\"/blog/site-fora-do-ar-causas-comuns/\">saiu do ar</a> por domínio, hospedagem ou certificado vencido, e ninguém percebeu.",
      },
      { type: "h2", text: "3. Sua ficha do Google Meu Negócio está vazia ou errada" },
      {
        type: "p",
        html: "Pra busca local, o <a href=\"/blog/google-meu-negocio-guia-completo/\">Perfil da Empresa no Google (o antigo Google Meu Negócio)</a> é decisivo: é o que faz você aparecer no mapa e no bloco de resultados com telefone e avaliações. Muita gente nem criou a ficha, ou criou e deixou sem categoria, sem horário, sem fotos e sem endereço certo. Ficha incompleta é motivo direto de não aparecer, e tem uma lista mais completa desses deslizes em <a href=\"/blog/erros-perfil-da-empresa-google/\">erros comuns que fazem o Perfil da Empresa não aparecer no Google</a>.",
      },
      {
        type: "ul",
        items: [
          "Reivindique e verifique sua ficha (é grátis, no próprio Google).",
          "Preencha categoria certa, endereço, horário, telefone e área de atendimento.",
          "Adicione fotos reais e mantenha as informações sempre atualizadas.",
          "Peça avaliação aos clientes satisfeitos, é peso grande no ranking local.",
        ],
      },
      { type: "h2", text: "4. Ninguém te procura pelo nome, te procuram pelo serviço" },
      {
        type: "p",
        html: "Se sua empresa só aparece quando alguém digita o nome exato dela, você depende de quem já te conhece. O cliente novo não sabe seu nome: ele digita o problema (“conserto de chuveiro”, “harmonização facial”, “reforma de apartamento”) mais o bairro. Se o seu site não fala a língua dessas buscas, ele não entra na disputa.",
      },
      {
        type: "quote",
        text: "Quem te acha pelo nome já é seu cliente. Quem você quer alcançar é quem digita o serviço e o bairro, e ainda não sabe que sua empresa existe.",
      },
      {
        type: "p",
        html: "A saída é ter conteúdo organizado em torno do que as pessoas de fato pesquisam: páginas por serviço, com o termo e a região certos. Foi por isso que a gente estruturou as páginas de <a href=\"/criar-landing-page/\">landing page</a> e <a href=\"/site-institucional/\">site institucional</a> por intenção de busca, não só pelo nome da marca.",
      },
      { type: "h2", text: "5. Seu site é lento ou quebra no celular" },
      {
        type: "p",
        html: "A maioria das buscas locais acontece no celular, e o Google prioriza páginas rápidas e que funcionam bem na tela pequena. Um site pesado, que demora a abrir ou embaralha no mobile, é rebaixado, e o visitante desiste antes mesmo de ver o que você oferece. Velocidade e versão mobile não são luxo, são requisito pra ranquear.",
      },
      { type: "h2", text: "Por onde começar" },
      {
        type: "p",
        html: "Se fosse pra colocar em ordem: primeiro tenha um endereço próprio na web que o Google consiga ler, depois arrume a ficha do Google Meu Negócio, e então cuide da base técnica (SEO on-page, velocidade, mobile) e do conteúdo por serviço e região. Não precisa ser tudo de uma vez, mas enquanto o primeiro passo não existe, os outros não têm onde se apoiar.",
      },
      {
        type: "p",
        html: "É exatamente esse pacote que a gente entrega na EngeTech Reis: sites feitos do zero pra empresas locais no Rio, já com <a href=\"/blog/site-para-negocio-local-rio-de-janeiro/\">SEO local</a> e velocidade desde o primeiro dia. Se quiser entender quanto isso custa, o <a href=\"/blog/quanto-custa-um-site-profissional/\">artigo sobre preço de site</a> abre a faixa real. Se preferir, é só chamar no WhatsApp que a gente olha o seu caso.",
      },
    ],
    faqs: [
      {
        q: "Porque minha empresa não aparece na pesquisa do Google?",
        a: "Quase sempre por um destes motivos: a empresa só tem Instagram, o site existe mas não tem a base técnica de SEO, o Perfil da Empresa no Google está vazio ou errado, o site não usa os termos que as pessoas pesquisam, ou ele é lento no celular. Comece pelo que está faltando e siga a ordem do artigo.",
      },
      {
        q: "Quanto tempo demora pra empresa aparecer no Google?",
        a: "Depende do ponto de partida. Um Perfil da Empresa novo e completo pode aparecer no mapa em poucos dias. Ganhar posição na busca por serviço leva mais tempo e depende de conteúdo, SEO on-page e reputação. Se o site acabou de ir pro ar e ainda não aparece nem pelo nome, veja no blog o artigo sobre quanto tempo um site novo leva pra aparecer no Google.",
      },
      {
        q: "Meu site está no ar, por que ele não aparece no Google mesmo assim?",
        a: "Estar no ar e estar indexado e bem posicionado são coisas diferentes. As causas mais comuns são título e descrição de página genéricos, ausência de dados estruturados, carregamento lento e conteúdo que não usa os termos que as pessoas realmente pesquisam.",
      },
      {
        q: "Como eu verifico se minha empresa está indexada no Google?",
        a: "Pesquise no Google por “site:” seguido do seu domínio, por exemplo site:seudominio.com.br. Se aparecer, o site está indexado e o problema é de posição, não de existência. Se não aparecer nada, o passo a passo está no artigo sobre site novo que não aparece no Google.",
      },
      {
        q: "Ter perfil no Google Meu Negócio substitui ter um site?",
        a: "Não. O Perfil da Empresa ajuda na busca local e no mapa, mas é limitado ao que o próprio Google permite mostrar. Um site é o único lugar onde você controla o conteúdo, aparece também na busca orgânica geral e consegue captar clientes fora do raio imediato do mapa.",
      },
    ],
  },
  {
    slug: "quanto-custa-um-site-profissional",
    titleTag: "Quanto Custa um Site Profissional em 2026",
    metaDescription:
      "Quanto custa um site profissional em 2026? Veja a faixa de preço real no Brasil, o que muda o valor e como não pagar caro por um template genérico.",
    h1: "Quanto custa um site profissional em 2026 (e o que muda o preço)",
    excerpt:
      "A faixa de preço real de um site no Brasil, o que faz o valor subir ou cair e como saber se você está pagando por um projeto de verdade ou por um template revendido.",
    keyword: "quanto custa um site profissional",
    category: "Preços",
    date: "2026-07-06",
    readingTime: "7 min",
    body: [
      {
        type: "p",
        html: "“Quanto custa um site?” é a primeira pergunta de quase todo dono de negócio, e a resposta honesta é: depende do que você chama de site. Um perfil de link na bio é uma coisa. Uma página feita pra aparecer no Google e trazer cliente é outra. Neste artigo a gente abre a faixa de preço real praticada no Brasil em 2026 e explica, sem enrolação, o que faz esse número subir ou descer.",
      },
      { type: "h2", text: "A faixa de preço real no Brasil" },
      {
        type: "p",
        html: "Fugindo dos dois extremos (o “site grátis” que na verdade te prende numa plataforma e o projeto de agência grande que custa uma fortuna), o mercado de sites para pequenos e médios negócios em 2026 gira em torno destas faixas:",
      },
      {
        type: "ul",
        items: [
          "<strong>Construtor faça-você-mesmo (Wix, Hostinger, etc.):</strong> de R$0 a R$50/mês. Barato de começar, mas o trabalho (e o resultado) fica todo na sua mão.",
          "<strong>Landing page profissional feita sob medida:</strong> a partir de R$497, podendo passar de R$3.000 dependendo do escopo e de quem faz.",
          "<strong>Site institucional com várias páginas:</strong> a partir de R$997, subindo conforme o número de páginas e recursos.",
          "<strong>Manutenção mensal (hospedagem, ajustes, suporte):</strong> normalmente entre R$100 e R$600/mês, quando existe.",
        ],
      },
      {
        type: "p",
        html: "Repare que a mesma coisa (“um site”) tem uma variação enorme de preço. Isso não é falta de padrão do mercado, é porque por baixo do mesmo nome existem entregas completamente diferentes.",
      },
      { type: "h2", text: "O que realmente muda o preço" },
      {
        type: "p",
        html: "Cinco fatores explicam quase toda a diferença entre um orçamento de R$500 e um de R$5.000:",
      },
      {
        type: "ul",
        items: [
          "<strong>Template ou sob medida.</strong> Um tema comprado e trocado de cor é rápido e barato, e tem cara de site pronto. Um projeto desenhado do zero pro seu negócio custa mais porque envolve design próprio, não revenda.",
          "<strong>SEO de verdade ou só “no ar”.</strong> Colocar um site online é fácil. Construí-lo pra aparecer no Google (títulos certos, dados estruturados, velocidade, versão mobile) é trabalho técnico que nem todo orçamento inclui.",
          "<strong>Número de páginas e integrações.</strong> Uma landing page única é diferente de um site com serviços, blog, formulário e <a href=\"/blog/chatbot-para-site-como-funciona/\">chatbot</a>. Cada peça a mais é tempo a mais.",
          "<strong>Quem faz.</strong> Freelancer iniciante, agência boutique ou agência grande cobram valores bem diferentes, e entregam níveis de acompanhamento diferentes.",
          "<strong>O que acontece depois.</strong> Site é coisa viva: precisa de <a href=\"/blog/por-que-site-precisa-de-manutencao/\">manutenção</a>, ajustes e suporte. Um preço muito baixo às vezes só empurra esses custos pra frente.",
        ],
      },
      {
        type: "quote",
        text: "Site barato que não aparece no Google não é economia, é dinheiro parado. O objetivo não é gastar pouco, é gastar no que traz cliente.",
      },
      { type: "h2", text: "Por que o site mais barato costuma sair mais caro" },
      {
        type: "p",
        html: "O construtor gratuito parece imbatível até você somar o tempo que gasta montando, os recursos travados atrás do plano pago e o fato de que, no fim, a página tem a mesma cara de milhares de outras. Um site que não passa credibilidade e não é encontrado na busca não gera orçamento, e um site que não gera orçamento, por mais barato que seja, custou caro.",
      },
      {
        type: "p",
        html: "A conta que importa não é o preço do site, é o retorno. Um único cliente novo fechado pelo site costuma pagar o projeto inteiro. A pergunta certa deixa de ser “qual o mais barato?” e vira “qual me traz cliente de forma previsível?”.",
      },
      { type: "h2", text: "Como saber se o preço é justo" },
      {
        type: "p",
        html: "Antes de fechar qualquer orçamento, faça estas perguntas a quem vai criar o seu site:",
      },
      {
        type: "ul",
        items: [
          "O design é feito do zero pro meu negócio ou é um template adaptado?",
          "O site já vem preparado pra aparecer no Google (SEO on-page e dados estruturados)?",
          "É rápido e pensado primeiro pro celular, que é de onde vem a maioria dos acessos?",
          "Existe um caminho claro do visitante até o contato (WhatsApp, formulário)?",
          "O que está incluso depois de publicado: ajustes, suporte, hospedagem?",
        ],
      },
      {
        type: "p",
        html: "Se as respostas forem sólidas, um valor a partir de algumas centenas de reais é justo e se paga rápido. Se forem vagas, provavelmente você está comparando um projeto de verdade com uma revenda de template, e aí o preço mais baixo é justamente o sinal de alerta.",
      },
      { type: "h2", text: "E na EngeTech Reis?" },
      {
        type: "p",
        html: "A gente cria sites e landing pages do zero pra negócios locais no Rio de Janeiro: identidade própria (nada de template), base de <a href=\"/blog/site-para-negocio-local-rio-de-janeiro/\">SEO local</a> feita desde o primeiro dia e um caminho único até o seu WhatsApp. Se quiser saber quanto ficaria o seu caso, é só chamar. A primeira conversa é sem compromisso e a gente te passa a faixa antes de qualquer coisa.",
      },
    ],
    faqs: [
      {
        q: "Quanto custa um site profissional em 2026?",
        a: "No Brasil, uma landing page sob medida parte de R$497, podendo passar de R$3.000 dependendo do escopo. Um site institucional com várias páginas parte de R$997. A manutenção mensal (hospedagem, ajustes, suporte) costuma ficar entre R$100 e R$600, quando existe.",
      },
      {
        q: "Por que sites parecidos têm preços tão diferentes?",
        a: "Cinco fatores explicam a diferença: se é template ou sob medida, se tem SEO de verdade ou só está “no ar”, o número de páginas e integrações, quem faz o projeto e o que está incluso depois de publicado.",
      },
      {
        q: "Vale a pena pagar mais caro por um site sob medida?",
        a: "Quando o objetivo é gerar cliente, sim. Um site que não passa credibilidade e não é encontrado na busca não gera orçamento, e um site que não gera orçamento, por mais barato que seja, custou caro. Um único cliente novo fechado pelo site costuma pagar o projeto inteiro.",
      },
      {
        q: "Quanto custa um site na EngeTech Reis?",
        a: "A landing page sai por R$497 de criação mais R$130 por mês de hospedagem e manutenção, e o chatbot é um adicional opcional. O site institucional parte de R$997 de desenvolvimento, com manutenção a partir de R$130 por mês. O valor final depende do escopo, por isso a primeira conversa no WhatsApp é sem compromisso.",
      },
    ],
  },
];

// Helper: busca um post pelo slug (páginas de post).
export function getPost(slug) {
  return POSTS.find((p) => p.slug === slug);
}

// Ordena do mais recente pro mais antigo (índice do blog). Datas iguais mantêm
// a ordem do array (sort estável) — por isso posts novos entram no topo de POSTS.
export function getPostsByDate() {
  return [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
}
