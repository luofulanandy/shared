export const domain = "5500bet.co";
export const keyword = "5500bet";
// SEO 要求, 每個路徑都加入 / 後綴
const addTrailingSlashToRoutes = (routes) => {
  const newRoutes = {};
  for (const path in routes) {
    let newPath = path;
    if (!newPath.endsWith("/")) {
      newPath = newPath + "/";
    }
    newRoutes[newPath] = routes[path];
  }
  return newRoutes;
};

export const routeTextMap = addTrailingSlashToRoutes({
  "/": {
    meta: {
      title: "5500bet Oficial | Entre, Jogue e Saque com Pix Instantâneo",
      description:
        "Ganhe bônus, jogue slots e aposte ao vivo no 5500bet! Plataforma confiável, giros grátis, odds turbinadas e saques imediatos. Cadastre-se agora!",
    },
    h1: {
      title:
        "Conheça o 5500bet: Cassino Online com Pix Rápido e Bônus de Verdade",
      desc: "Se você procura uma casa de apostas que valorize seu tempo e seu jogo, o 5500bet é a escolha certa. Criado para jogadores brasileiros, o site oferece tudo o que você precisa para apostar com segurança e emoção.<br/><br/>São centenas de jogos: desde slots com giros grátis, até cassino ao vivo com dealers reais. E se você é fã de esportes, vai adorar o sistema de apostas ao vivo com odds atualizadas em tempo real.<br/><br/>• Além disso, o 5500bet conta com:<br/><br/>• Bônus de boas-vindas generoso<br/>• Depósitos e saques via Pix em minutos<br/>• Promoções semanais exclusivas<br/>• Suporte 24h em português<br/><br/>A navegação é simples e rápida, com interface leve tanto no computador quanto no celular. Tudo pensado para facilitar a sua vida e aumentar suas chances de vitória.<br/><br/>Crie sua conta hoje mesmo e comece com um bônus exclusivo. No 5500bet, você joga, se diverte e ainda tem a chance de transformar seus palpites em prêmios reais.",
    },
    h2: [
      {
        title: "Recém-Chegados: Acesse Vantagens Únicas na Plataforma 5500bet",
        desc: "Quando você se inscreve na 5500bet, instantaneamente obtém privilégios especiais após sua primeira recarga. Explore títulos, expanda suas possibilidades e aproveite propostas complementares facilmente ativáveis no painel. Todas as ofertas são explicadas de maneira clara e transparente. Precisa de assistência? Nossa equipe está preparada para demonstrar como aproveitar cada vantagem.",
      },
      {
        title: "Assistência e Transações na Plataforma 5500bet",
        desc: "Obtenha ajuda em português 24 horas por dia através de chat, além de contar com transferências simplificadas por Pix, cartão ou boleto. Proteção é essencial: todas as operações são resguardadas e você pode consultar relatórios completos sobre seu jogo responsável. Praticidade e confiabilidade em cada transação.",
      },
      {
        title: "Propostas Irrecusáveis na Plataforma 5500bet",
        desc: "Inscreva-se e conquiste 150 rodadas gratuitas, bônus duplicado na primeira transferência e acesso ao Clube VIP. Toda semana, aproveite Cashback Turbo de até 50% nas apostas. As ofertas mudam constantemente, trazendo novidades e mais oportunidades de conquistar prêmios.",
      },
    ],
  },
  "/promocoes": {
    meta: {
      title: "5500bet Promoções: Ofertas Especiais para Jogadores Brasileiros",
      description:
        "Aproveite as promoções da 5500bet! Bônus exclusivos, apostas grátis, cashbacks e giros toda semana. Participe e jogue com vantagens reais hoje.",
    },
    h1: {
      title:
        "5500bet Promoções: Bônus, Cashback e Ofertas Exclusivas Para Você",
      desc: "Na página de promoções da 5500bet, você encontra as melhores oportunidades para aumentar suas chances de ganhar. Seja novo ou jogador frequente, aqui as vantagens são reais: bônus de boas-vindas, giros grátis, cashback diário e ofertas personalizadas estão sempre disponíveis.<br/><br/>Ao se cadastrar, você já garante um bônus inicial que pode ser usado em slots, roleta, blackjack ou apostas esportivas ao vivo. E se você já é cliente, aproveite as promoções semanais, com recargas turbinadas, giros grátis e até Pix com valor dobrado em campanhas relâmpago.<br/><br/>Todos os benefícios são pensados para valorizar sua fidelidade. A plataforma também oferece programas VIP com recompensas progressivas, promoções sazonais temáticas, e eventos com prêmios em dinheiro e brindes físicos.<br/><br/>Com atualizações constantes, a 5500bet se destaca por oferecer promoções transparentes e acessíveis, sem letras miúdas ou burocracias. Além disso, todos os bônus vêm com instruções claras sobre como utilizar e sacar os ganhos, sempre respeitando a legislação brasileira de jogos online.<br/><br/>Acesse agora e descubra qual promoção está ativa hoje. Jogue com inteligência, aproveite os bônus e transforme cada aposta em uma nova chance de vitória.",
    },
  },
  "/slots": {
    meta: {
      title: "5500bet Slots | Bônus, Giros Grátis e Prêmios em Dinheiro",
      description:
        "Aposte nos caça-níqueis da 5500bet! Ganhe bônus no cadastro, giros grátis e saque seus prêmios via Pix. Slots populares e jackpots todos os dias!",
    },
    h1: {
      title:
        "5500bet Slots: Jogue Seus Caça-Níqueis Favoritos com Giros Grátis e Premiação Real",
      desc: "Chegou a hora de girar e ganhar! A 5500bet Slots oferece uma seleção incrível de caça-níqueis online para todos os estilos de jogador. Dos clássicos aos lançamentos mais quentes, aqui você encontra tudo: temas envolventes, sons imersivos e rodadas cheias de emoção.<br/><br/>Ao se cadastrar, você já começa com bônus de boas-vindas e pode ativar giros grátis em slots selecionados. E o melhor? Seus ganhos podem ser sacados via Pix instantâneo, sem complicação.<br/><br/>A 5500bet traz:<br/><br/>🎰 Slots com jackpots diários<br/>💰 Cashback para quem joga com frequência<br/>🎁 Bônus exclusivos de recarga para slots<br/>📱 Acesso fácil via app ou navegador móvel<br/><br/>E se bater qualquer dúvida, o suporte em português está online 24h pra te ajudar. Aqui, sua diversão é levada a sério — com jogos auditados, alta taxa de retorno e promoções toda semana.<br/><br/>Não importa se você busca sorte ou estratégia. Na 5500bet, cada giro pode mudar seu jogo. Experimente agora os melhores slots do Brasil e sinta a adrenalina de ganhar de verdade!",
    },
  },
  "/jogos": {
    meta: {
      title: "5500bet Jogos | Cassino Online com Slots, Mesa e Ao Vivo",
      description:
        "Explore os jogos da 5500bet: caça-níqueis, roleta, blackjack, poker e apostas ao vivo. Plataforma confiável, bônus ativo e saques via Pix.",
    },
    h1: {
      title: "5500bet Jogos: Tudo o Que Você Procura para Apostar com Emoção",
      desc: "Se você gosta de jogar com emoção de verdade, a 5500bet Jogos é o lugar certo! Aqui, a diversão nunca para: são slots incríveis com bônus, cassino ao vivo, apostas esportivas em tempo real e muito mais.<br/><br/>Você pode jogar:<br/><br/>🎰 Caça-níqueis com giros grátis e jackpots diários<br/>🎲 Roleta e blackjack com dealers reais, ao vivo<br/>⚽ Apostas esportivas com odds atualizadas o tempo todo<br/>💸 Com Pix para saque e depósito instantâneo<br/><br/>O melhor? Tudo funciona direto no seu celular ou computador, com visual moderno, sistema seguro e navegação simples. E se bater alguma dúvida, o suporte está sempre online pra te ajudar.<br/><br/>Além disso, todos os novos jogadores ganham bônus de boas-vindas, e quem joga com frequência participa de promoções exclusivas e cashback semanal.<br/><br/>Na 5500bet, você joga no seu tempo, do seu jeito — com chance real de ganhar e com toda a segurança de um cassino online sério.",
    },
  },
  "/baixar": {
    meta: {
      title: "Baixar 5500bet | App Oficial de Cassino e Apostas no Celular",
      description:
        "Baixe o app da 5500bet e jogue onde quiser: slots, apostas ao vivo, roleta e muito mais. Aplicativo leve, seguro e com bônus exclusivo para mobile.",
    },
    h1: {
      title:
        "Baixe Agora o App 5500bet e Jogue Slots, Apostas e Cassino com Bônus Instantâneo",
      desc: "Chega de esperar! O app 5500bet já está disponível para download e vem com bônus exclusivo para quem joga no celular. Baixe grátis, instale e comece a rodar os slots mais premiados da plataforma.<br/><br/>Com o app 5500bet, você pode:<br/><br/>🔥 Apostar ao vivo em esportes<br/>🎰 Girar slots com giros grátis<br/>💸 Sacar via Pix direto do app<br/>🎁 Ativar bônus especiais mobile<br/><br/>Tudo isso em um aplicativo leve, seguro e 100% otimizado para seu celular Android ou iOS. Prefere instalar via APK? O download é simples e vem direto do site oficial.<br/><br/>E mais: o app é atualizado com frequência, garantindo novos jogos, promoções e performance de alto nível. Não perca tempo navegando em navegadores lentos — baixe o 5500bet agora e jogue com liberdade total.<br/><br/>Baixe, jogue e ganhe. Com o app 5500bet, o cassino vai com você no bolso!",
    },
    h2: [
      {
        title: "Baixe e Divirta-se Onde Quiser com o Aplicativo 5500bet",
        desc: "Transporte o entretenimento da 5500bet para qualquer local! O aplicativo, disponível para Android e iOS, oferece navegação suave e todos os recursos para jogar no seu ritmo. Nossa equipe atualiza o app regularmente para garantir novidades, estabilidade e a melhor experiência no seu celular, seja onde for.",
      },
    ],
  },
  "/sobre": {
    meta: {
      title: "Sobre a 5500bet | Diversão, Prêmios e Confiança em Um Só Lugar",
      description:
        "A 5500bet é mais que um cassino. É uma plataforma onde você joga com segurança, ganha bônus e aposta em tempo real com suporte em português.",
    },
    h1: {
      title:
        "Sobre a 5500bet: Plataforma Completa de Cassino Online e Apostas no Brasil",
      desc: "A 5500bet é uma plataforma digital focada em oferecer uma experiência completa e segura no universo dos jogos de azar online. Com uma ampla variedade de opções, incluindo slots com bônus, cassino ao vivo com crupiês reais, apostas esportivas em tempo real e promoções diárias, a 5500bet se consolidou como uma das marcas mais confiáveis entre os apostadores brasileiros.<br/><br/>A empresa opera com tecnologia de ponta e altos padrões de segurança digital, garantindo transações rápidas e protegidas, além de pagamentos via Pix com saque instantâneo. O ambiente de jogo é licenciado, auditado regularmente e oferece suporte ao cliente 24h por dia, 7 dias por semana, totalmente em português.<br/><br/>A 5500bet também investe em responsabilidade no jogo, oferecendo ferramentas de controle de apostas e limites personalizados para seus usuários. Além disso, todos os novos jogadores recebem bônus de boas-vindas e podem participar de um programa VIP com benefícios exclusivos.<br/><br/>Com foco em inovação, confiança e transparência, a missão da 5500bet é oferecer um espaço onde o entretenimento se alia à segurança e à praticidade. Se você busca uma plataforma confiável, moderna e repleta de oportunidades, a 5500bet é o lugar ideal para começar.",
    },
    h2: [
      {
        title: "Conheça Tudo Sobre a Plataforma 5500bet",
        desc: "A 5500bet é reconhecida nacionalmente em entretenimento online, trazendo slots, apostas e campanhas com máxima proteção. Nosso objetivo é garantir diversão responsável, atendimento em português e ajuda sempre disponível para todos.",
      },
    ],
  },
  "/registrar": {
    meta: {
      title: "Registrar 5500bet | Bônus no Cadastro e Jogo Liberado na Hora",
      description:
        "Registre-se grátis na 5500bet, ganhe bônus e jogue slots, roleta e apostas ao vivo. Cassino online rápido, confiável e com suporte em português.",
    },
    h1: {
      title: "Registrar 5500bet: Comece Agora a Jogar e Ganhar com Bônus e Pix",
      desc: "Se você está pronto pra entrar no mundo dos slots, apostas e prêmios reais, o primeiro passo é simples: registrar-se na 5500bet. Em menos de dois minutos, você já estará com a conta ativa, o bônus liberado e os jogos disponíveis no seu celular ou computador.<br/><br/>A 5500bet é feita pra quem quer jogar com praticidade e segurança. Ao criar sua conta, você recebe um bônus de boas-vindas que pode ser usado em slots, cassino ao vivo ou apostas esportivas. Tem jogos pra todos os gostos — desde os caça-níqueis clássicos até roleta, blackjack e futebol ao vivo.<br/><br/>✨ Por que registrar na 5500bet?<br/><br/>🚀 Cadastro grátis e sem complicação<br/>🎁 Bônus liberado logo após o primeiro depósito<br/>📱 Interface leve e fácil de usar<br/>💸 Saques rápidos via Pix<br/>🎰 Promoções novas toda semana<br/><br/>Ah, e se pintar dúvida, o atendimento em português está sempre pronto pra te ajudar. Então não perde tempo — registre-se na 5500bet agora mesmo e aproveite tudo o que o melhor cassino online tem pra te oferecer!",
    },
    h2: [
      {
        title:
          "Procedimento Detalhado para Criar Sua Conta na Plataforma 5500bet",
        desc: "Inscreva-se em minutos e inicie sua jornada com os melhores títulos disponíveis. Aproveite ofertas exclusivas para novos membros e conte com assistência especializada em cada etapa do processo de registro.",
      },
    ],
  },
  "/suporte": {
    meta: {
      title: "5500bet Suporte | Atendimento Rápido e 100% em Português",
      description:
        "Acesse o suporte da 5500bet: ajuda via chat, e-mail ou WhatsApp. Tire dúvidas sobre cadastro, pagamentos, apostas e mais. Atendimento 24h.",
    },
    h1: {
      title:
        "5500bet Suporte: Fale com a Gente Quando Precisar, 24 Horas por Dia",
      desc: "Na 5500bet, você nunca está sozinho. Se precisar de ajuda, nosso time de suporte está disponível 24h, pronto pra tirar qualquer dúvida ou resolver qualquer problema — do jeito que você merece: rápido, simples e em português.<br/><br/>Está com problemas para:<br/><br/>• Fazer login?<br/>• Ativar seu bônus?<br/>• Apostar ao vivo ou sacar via Pix?<br/><br/>Relaxa, a gente resolve! É só entrar em contato por:<br/><br/>📲 WhatsApp oficial da 5500bet<br/>💬 Chat online direto no site<br/>📧 E-mail com retorno em tempo recorde<br/><br/>Além disso, temos uma página de perguntas frequentes (FAQ) sempre atualizada, com as respostas para as dúvidas mais comuns dos jogadores.<br/><br/>Seja você novo na plataforma ou apostador experiente, nosso suporte é preparado para te ajudar com tudo: cadastro, apostas, slots, bônus e promoções. E o melhor? Atendimento 100% humano e sem robô enrolando.",
    },
    h2: [
      {
        title: "Assistência 24 Horas na Plataforma 5500bet",
        desc: "Nossa equipe está sempre disponível para ajudar, em português, com qualquer dúvida sobre sua experiência na 5500bet. Receba respostas rápidas e orientações precisas para aproveitar todos os recursos da plataforma.",
      },
    ],
  },
  "/login": {
    meta: {
      title: "5500bet Login | Entrar e Jogar Slots, Cassino e Esportes Ao Vivo",
      description:
        "Clique para fazer login na 5500bet e tenha acesso instantâneo aos jogos, promoções, bônus e apostas. Entrar é fácil, rápido e 100% seguro.",
    },
    h1: {
      title:
        "5500bet Login: Entre na Sua Conta e Continue sua Sorte com um Clique",
      desc: 'Volte agora mesmo para os seus jogos favoritos! Com o login 5500bet, você acessa tudo em segundos: cassino ao vivo, slots com giros grátis, apostas esportivas, promoções, bônus e muito mais.<br/><br/>✅ Entrar com e-mail ou celular<br/>✅ Recuperação de senha simples<br/>✅ Login 100% seguro<br/>✅ Suporte em tempo real 24h<br/><br/>Perdeu o acesso? Clique em "Esqueci minha senha" ou fale com a gente pelo WhatsApp ou chat online. Tudo foi feito pra você entrar, jogar e ganhar — sem complicações.<br/><br/>Se ainda não tem conta, registre-se agora mesmo e aproveite os bônus exclusivos para novos jogadores!',
    },
    h2: [
      {
        title: "Acesse com Proteção e Rapidez na Plataforma 5500bet",
        desc: "Acesse sua conta em instantes pelo site oficial da 5500bet. Com tecnologia avançada, seus dados ficam protegidos e você aproveita todos os recursos com total tranquilidade.",
      },
    ],
  },
});

export const text = {
  featuredGames: [
    {
      title:
        "Descubra jogos inovadores e criativos para transformar cada rodada em uma experiência inesquecível na 5500bet.",
      desc: `Na 5500bet, a inovação é fundamental: nossa coleção de jogos foi desenvolvida para proporcionar aos usuários uma experiência visual e sonora de excelência. Cada título é criado por empresas reconhecidas, trazendo gráficos modernos, trilhas sonoras envolventes e mecânicas de jogo que fogem do comum. Você encontrará desde aventuras históricas e jornadas fantásticas até temas atuais e divertidos, todos com recursos especiais como rodadas extras, multiplicadores e prêmios progressivos. Nossa plataforma é atualizada frequentemente com os lançamentos mais aguardados do setor, garantindo que você sempre tenha novidades para experimentar. Além disso, os jogos da 5500bet são otimizados para todos os dispositivos, permitindo que você jogue com fluidez no computador, tablet ou celular. Aproveite promoções exclusivas, torneios e rankings semanais para desafiar outros jogadores e conquistar prêmios incríveis. Na 5500bet, cada rodada é uma nova chance de se surpreender, ganhar recompensas e viver momentos de pura diversão e emoção, seja você um iniciante ou um entusiasta experiente de jogos.`,
    },
    {
      title:
        "A cada semana, novas oportunidades de vitória com jogos temáticos, bônus exclusivos e prêmios progressivos aguardam por você.",
      desc: `A emoção nunca para na 5500bet: semanalmente, adicionamos novos jogos temáticos para manter sua experiência sempre renovada e empolgante. Nossos títulos são desenvolvidos com tecnologia de ponta, oferecendo animações realistas, efeitos visuais impressionantes e funcionalidades inovadoras, como rodadas bônus interativas e símbolos especiais. Os prêmios progressivos aumentam a cada aposta, criando a expectativa de grandes conquistas a qualquer momento. Para os fãs de desafios, promovemos torneios exclusivos onde você pode competir com outros jogadores e subir no ranking para ganhar prêmios em dinheiro, giros grátis e bônus de recarga. Nossa equipe de curadoria garante que cada jogo ofereça não só diversão, mas também chances reais de ganhos, com RTPs competitivos e transparência total. Descubra jogos inspirados em filmes, culturas, mitologia e muito mais, todos disponíveis em uma interface intuitiva e segura. Na 5500bet, cada semana é uma nova aventura, cheia de oportunidades para transformar sua sorte em grandes conquistas.`,
    },
  ],
  whyChoose: [
    {
      title:
        "Aproveite bônus exclusivos, participe de campanhas diárias e desfrute de uma plataforma feita para premiar você de verdade.",
      desc: `A 5500bet foi criada para quem busca mais do que apenas jogos: aqui, cada usuário é valorizado com uma série de benefícios exclusivos. Desde o momento do cadastro, você já recebe bônus de boas-vindas generosos para começar sua jornada com o pé direito. Nossa plataforma oferece campanhas diárias, cashback, sorteios e desafios semanais, garantindo que sempre haja uma nova oportunidade de ganhar. O programa de fidelidade recompensa sua dedicação com prêmios crescentes, acesso antecipado a lançamentos e atendimento VIP. Além disso, a 5500bet investe em tecnologia de ponta para garantir transações rápidas, seguras e total transparência em todas as operações. Nossa equipe de suporte está disponível 24 horas por dia para ajudar com qualquer dúvida, tornando sua experiência ainda mais tranquila. Junte-se à comunidade 5500bet, participe de torneios exclusivos e descubra por que somos referência em entretenimento, inovação e premiação no universo dos jogos online.`,
    },
    {
      title:
        "Faça parte da comunidade 5500bet e viva a emoção de grandes conquistas, recompensas constantes e suporte dedicado em todos os momentos.",
      desc: `Na 5500bet, você não está sozinho: nossa comunidade é formada por usuários apaixonados, sempre prontos para compartilhar dicas, celebrar conquistas e participar de eventos especiais. Organizamos torneios regulares, desafios coletivos e rankings que estimulam a competição saudável e premiam os melhores desempenhos. O ambiente é seguro, transparente e pensado para proporcionar diversão sem preocupações, com ferramentas de controle de jogo responsável e limites personalizados. Nossa equipe de suporte é treinada para oferecer atendimento ágil e eficiente, disponível 24/7 para resolver qualquer questão. Além disso, a 5500bet investe em campanhas promocionais frequentes, giros grátis, bônus surpresa e cashback, tornando cada visita ao site uma nova oportunidade de ganhar. Venha fazer parte de uma plataforma que valoriza seus usuários, incentiva a interação e transforma cada aposta em uma experiência memorável de entretenimento e recompensa.`,
    },
  ],
  signUpNow: {
    title: "Cadastre-se e Garanta Bônus de Boas-Vindas!",
    desc: "Junte-se à 5500bet agora e aproveite campanhas exclusivas para novos participantes.",
  },
};

export const faq = [
  {
    title: "Como funcionam os jogos de slots online?",
    description:
      'Antes de começar, o jogador define o valor da aposta usando os botões "+" e "–" presentes na maioria das slots. Cada máquina tem suas próprias características, e algumas oferecem mais possibilidades de prêmio. Normalmente, em slots com múltiplas linhas de pagamento, apostar em todas as linhas significa multiplicar o valor por linha pelo número total de linhas. Quanto mais linhas forem ativadas, maior será o valor apostado, mas também aumentam as chances de ganhar.',
  },
  {
    title: "É possível jogar slots no celular?",
    description:
      "Nossos jogos funcionam perfeitamente em diferentes dispositivos, mantendo a qualidade e as funcionalidades. Basta acessar pelo smartphone ou tablet para curtir seus slots favoritos, com gráficos de alta definição e desempenho igual ao do computador.",
  },
  {
    title: "Os slots online são confiáveis?",
    description:
      "Na 5500bet, a proteção dos nossos usuários é prioridade máxima. Utilizamos sistemas de segurança e criptografia sempre atualizados para garantir sua tranquilidade. Sua privacidade é essencial, e só trabalhamos com parceiros confiáveis. Assim, você pode jogar com confiança, sabendo que sua segurança está garantida.",
  },
  {
    title: "Quais slots fazem mais sucesso?",
    description:
      "Algumas máquinas de slots são constantemente as favoritas dos jogadores. No NetBet, os títulos mais jogados incluem: Starburst da NetEnt; Book of Dead, Fire Joker e Legacy of Dead da Play'n GO; Shining Crown da Amusnet; Wolf Gold da Pragmatic Play; Book of Immortals da iSoftBet.",
  },
  {
    title: "Quais slots oferecem os melhores prêmios?",
    description:
      "No NetBet, selecionamos slots com ótimas oportunidades de ganho. Todas apresentam RTP (Retorno ao Jogador) entre 94% e 96%, acima da média das slots online. Apesar de pequenas variações entre os jogos, todos os títulos do NetBet seguem padrões confiáveis de pagamento.",
  },
];

// word limit: 80
export const about = [
  {
    icon: "Award",
    title: "Quais benefícios os bônus de cassino proporcionam?",
    description:
      "Os bônus em cassinos online elevam as chances de vitória dos jogadores. No 5500bet, há várias promoções disponíveis. Para aproveitá-las ao máximo, é importante entender as regras, como o rollover. Por exemplo, um bônus de 100 reais com exigência de 30x requer apostas totais de 3.000 reais antes de liberar o saque.",
  },
  {
    icon: "ClipboardList",
    title: "Como funcionam as condições dos bônus?",
    description:
      "As condições dos bônus determinam quantas vezes o valor recebido deve ser apostado antes de ser possível sacar. Slots geralmente contribuem 100% para esse requisito, enquanto outros jogos podem ter peso reduzido. O prazo para cumprir as exigências varia de 7 a 30 dias, podendo haver limites para apostas e saques. Conhecer essas condições evita imprevistos e permite aproveitar melhor as promoções.",
  },
  {
    icon: "Joystick",
    title: "Por que experimentar jogos grátis em cassinos online?",
    description:
      "A opção de jogar gratuitamente no 5500bet é ideal para aprender e se divertir sem riscos financeiros. Você pode testar diferentes jogos, entender as regras e experimentar estratégias antes de apostar dinheiro real. Aproveite para ganhar confiança e explorar vários estilos e modos sem limitações.",
  },
  {
    icon: "Wallet",
    title: "Quais métodos de pagamento estão disponíveis?",
    description:
      "A praticidade e a segurança nas transações são essenciais. No 5500bet, você pode escolher entre cartões, transferências bancárias ou carteiras digitais. O site utiliza tecnologia avançada para proteger suas operações. Fique atento ao tempo de processamento e possíveis taxas para selecionar a melhor opção para depósitos e saques.",
  },
  {
    icon: "Headphones",
    title: "Como funciona o suporte ao cliente?",
    description:
      "O suporte ao cliente do 5500bet está sempre pronto para ajudar em qualquer situação. Você pode entrar em contato por chat, e-mail ou telefone e receberá um atendimento ágil e eficiente. Conte com a equipe para esclarecer dúvidas sobre pagamentos, promoções ou funcionamento dos jogos sempre que precisar.",
  },
];

export const vipSection = {
  title: "Clube VIP",
  subtitle:
    "Desfrute de benefícios exclusivos e atendimento personalizado no nosso clube VIP.",
  cards: [
    {
      icon: "Crown",
      title: "Acesso Prioritário",
      desc: "Obtenha suporte dedicado e entrada antecipada a promoções especiais reservadas para membros VIP.",
    },
    {
      icon: "Star",
      title: "Bônus Exclusivos",
      desc: "Desfrute de bônus diferenciados, cashback ampliado e recompensas únicas em cada etapa do seu progresso.",
    },
    {
      icon: "Gem",
      title: "Eventos Privados",
      desc: "Participe de torneios e eventos exclusivos, com prêmios e experiências reservadas apenas para VIPs.",
    },
  ],
};

// export const carnavalExperience = {
//   title: "✨Experiência de Carnaval",
//   desc: "Mergulhe na energia contagiante do Carnaval! Viva momentos únicos, repletos de alegria, cores e experiências inesquecíveis, tudo na 5500bet.",
//   highlights: [
//     {
//       icon: "PartyPopper",
//       title: "Alegria sem limites",
//       desc: "Experimente a vibração do Carnaval com festas, prêmios e entretenimento garantido para todos os jogadores.",
//     },
//     {
//       icon: "Music",
//       title: "Música e Ritmo",
//       desc: "Entre no clima com trilhas sonoras vibrantes e efeitos especiais que trazem a energia do samba e do axé.",
//     },
//     {
//       icon: "Users",
//       title: "Comunidade Unida",
//       desc: "Participe de eventos coletivos, desafios e promoções exclusivas para celebrar junto com outros jogadores.",
//     },
//     {
//       icon: "Confetti",
//       title: "Premiações Especiais",
//       desc: "Aproveite sorteios e bônus exclusivos durante o Carnaval, com chances extras de ganhar.",
//     },
//     {
//       icon: "Ticket",
//       title: "Acesso VIP",
//       desc: "Garanta seu lugar em eventos e promoções limitadas, reservadas para participantes do Carnaval Experience.",
//     },
//   ],
// };

export const gamesSection = {
  title: "Tipos de Jogos",
  desc: "Explore as diferentes opções de jogos na 5500bet e encontre a diversão ideal para você. Em Jogos de Mesa, teste suas estratégias em clássicos como roleta, blackjack e bacará, com muita emoção a cada rodada. No mundo dos E-sports, viva disputas intensas e faça parte da comunidade gamer. Os Jogos para Celular trazem praticidade e entretenimento em qualquer lugar, com títulos feitos para dispositivos móveis. Em Favoritos, reúna os jogos que mais curte para acessar rapidamente. Experimente, jogue e conquiste!",
  categories: [
    {
      icon: "Dice3",
      title: "Jogos de Mesa",
      desc: "Teste suas habilidades em jogos clássicos como roleta, blackjack e bacará, com mesas modernas e interativas. Obtenha bônus, participe de torneios e troque dicas com outros jogadores. Viva a tradição dos cassinos com inovação e segurança na 5500bet!",
    },
    {
      icon: "Gamepad2",
      title: "E-sports",
      desc: "Aposte em grandes campeonatos de League of Legends, Dota 2 e CS:GO. Assista partidas ao vivo, aproveite promoções e aposte com segurança. Na 5500bet, a emoção dos E-sports está garantida!",
    },
    {
      icon: "Smartphone",
      title: "Jogos para Celular",
      desc: "Jogue quando e onde quiser com títulos feitos para o seu celular. Descubra novidades, bônus e uma experiência personalizada. Compartilhe a diversão com amigos e jogue com segurança!",
    },
    {
      icon: "Star",
      title: "Favoritos",
      desc: "Acesse rapidamente os jogos que mais gosta. Monte sua lista personalizada, fique por dentro das novidades e aproveite promoções especiais. Na 5500bet, tudo o que você adora está sempre à mão!",
    },
  ],
};

// component: PromotionCards
export const promotionCards = [
  {
    emoji: "🪙",
    title: "Booster de Bônus: receba até 150% a mais no primeiro depósito",
    desc: "Comece forte com crédito extra liberado na 5500bet assim que recarregar. Ative a promoção e jogue com um saldo inicial bem maior desde a primeira transação.",
  },
  {
    emoji: "🕹️",
    title: "Mais de 300 Giros Grátis: aproveite slots escolhidos a dedo",
    desc: "Teste caça‑níqueis selecionados com rodadas sem custo para conhecer recursos, temas e bônus, ampliando suas possibilidades de acerto em cada sessão.",
  },
  {
    emoji: "🔁",
    title: "10% de Cashback imediato em apostas válidas",
    desc: "Receba automaticamente parte do valor apostado de volta. Organize melhor seu saldo e estenda o tempo de jogo com retorno aplicado em cada rodada elegível.",
  },
  {
    emoji: "🥇",
    title: "Torneios Semanais: avance no ranking e ganhe recompensas",
    desc: "Participe de disputas exclusivas, some pontos, evolua na tabela e desbloqueie prêmios diferenciados. Enfrente a comunidade e prove seu melhor jogo.",
  },
  {
    emoji: "🌟",
    title:
      "Programa VIP: benefícios exclusivos, bônus extras e suporte prioritário",
    desc: "Acesse vantagens premium, atendimento com prioridade e promoções sob medida. Uma experiência de alto nível para quem busca vantagens concretas do início ao fim.",
  },
  {
    emoji: "🎉",
    title: "Ofertas Sazonais: bônus temáticos e recompensas adicionais",
    desc: "Em períodos comemorativos e eventos especiais, ative pacotes promocionais exclusivos, encare desafios inéditos e receba prêmios extras — com novidades constantes.",
  },
];
