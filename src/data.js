export const domain = "5500betcom-5500bet.com";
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
      title: "5500bet | Cassino Online e Apostas Seguras",
      description:
        "Descubra o 5500bet: cassino online, slots e apostas esportivas com Pix rápido, bônus exclusivos e segurança de alto nível.",
    },
    h1: {
      title: "5500bet – Plataforma Completa para Apostadores",
      desc: "O 5500bet é uma plataforma de entretenimento digital projetada para oferecer a melhor experiência em cassino online e apostas esportivas. Com interface moderna e tecnologia de ponta, o site garante que cada usuário tenha acesso rápido, seguro e prático aos seus jogos e apostas favoritas.<br/><br/>A variedade é um dos grandes diferenciais do 5500bet. No cassino, você encontra desde os clássicos como roleta, blackjack e baccarat, até os mais modernos slots online com jackpots progressivos e rodadas grátis. Já na área de esportes, a cobertura vai de campeonatos nacionais a ligas internacionais, com opções de apostas ao vivo e odds competitivas.<br/><br/>O sistema de pagamento via Pix garante depósitos e retiradas no mesmo dia, proporcionando agilidade sem abrir mão da segurança. Além disso, a plataforma oferece criptografia avançada para proteger todas as transações e informações pessoais.<br/><br/>O 5500bet também se destaca por suas promoções exclusivas, bônus de boas-vindas e programas de fidelidade que recompensam jogadores ativos. E para quem busca suporte de qualidade, o atendimento ao cliente está disponível 24 horas por dia.<br/><br/>Seja para jogar no cassino ao vivo ou para apostar no seu time favorito, o 5500bet oferece um ambiente confiável, divertido e repleto de oportunidades de ganho.",
    },
    h2: [
      {
        title: "Recém-Chegados: Acesse Benefícios Exclusivos na Plataforma 5500bet",
        desc: "Quando você se registra na 5500bet, imediatamente obtém privilégios especiais após sua primeira recarga. Explore títulos, amplie suas possibilidades e aproveite propostas complementares facilmente ativáveis no painel. Todas as ofertas são explicadas de forma clara e transparente. Precisa de assistência? Nossa equipe está preparada para demonstrar como aproveitar cada benefício.",
      },
      {
        title: "Suporte e Transações na Plataforma 5500bet",
        desc: "Obtenha assistência em português 24 horas por dia através de chat, além de contar com transferências simplificadas por Pix, cartão ou boleto. Proteção é fundamental: todas as operações são resguardadas e você pode consultar relatórios completos sobre seu jogo responsável. Praticidade e confiabilidade em cada transação.",
      },
      {
        title: "Propostas Irrecusáveis na Plataforma 5500bet",
        desc: "Registre-se e conquiste 150 rodadas gratuitas, bônus duplicado na primeira transferência e acesso ao Clube VIP. Toda semana, aproveite Cashback Turbo de até 50% nas apostas. As ofertas mudam constantemente, trazendo novidades e mais oportunidades de conquistar prêmios.",
      },
    ],
    promoCards: [
      {
        emoji: "🪙",
        title: "Impulsor de Bônus: obtenha até 150% adicional no primeiro depósito",
        desc: "Inicie com força total através de crédito extra disponibilizado na 5500bet imediatamente após recarregar. Ative a promoção e desfrute de um saldo inicial significativamente maior desde a primeira transação.",
      },
      {
        emoji: "🕹️",
        title: "Mais de 300 Rodadas Gratuitas: aproveite slots cuidadosamente selecionados",
        desc: "Experimente caça‑níqueis criteriosamente escolhidos com rodadas sem custo para explorar recursos, temas e bônus, expandindo suas possibilidades de sucesso em cada sessão.",
      },
      {
        emoji: "🔁",
        title: "10% de Cashback instantâneo em apostas válidas",
        desc: "Receba automaticamente uma parcela do valor apostado de volta. Gerencie melhor seu saldo e prolongue o tempo de jogo com retorno aplicado em cada rodada elegível.",
      },
      {
        emoji: "🥇",
        title: "Competições Semanais: progredir no ranking e conquistar recompensas",
        desc: "Participe de disputas exclusivas, acumule pontos, evolua na tabela e desbloqueie prêmios diferenciados. Enfrente a comunidade e demonstre seu melhor desempenho.",
      },
      {
        emoji: "🌟",
        title:
          "Programa VIP: vantagens exclusivas, bônus adicionais e suporte prioritário",
        desc: "Acesse benefícios premium, atendimento com prioridade e promoções personalizadas. Uma experiência de alto padrão para quem busca vantagens concretas do início ao fim.",
      },
      {
        emoji: "🎉",
        title: "Ofertas Sazonais: bônus temáticos e recompensas complementares",
        desc: "Em períodos comemorativos e eventos especiais, ative pacotes promocionais exclusivos, enfrente desafios inéditos e receba prêmios extras — com novidades constantes.",
      },
    ],
  },
  "/promocoes": {
    meta: {
      title: "5500bet Promoções | Cassino, Slots e Apostas com Bônus",
      description:
        "Veja as promoções 5500bet: bônus de boas-vindas, jackpots, cashback e Pix rápido no cassino, slots e esportes.",
    },
    h1: {
      title: "5500bet Promoções – Entre e Ganhe Mais Hoje",
      desc: "As promoções da 5500bet são a maneira perfeita de turbinar sua experiência de jogo. Logo no primeiro depósito, você já recebe um bônus de boas-vindas que aumenta suas chances de vitória no cassino online, slots e apostas esportivas.<br/><br/>Há promoções para todos os perfis: rodadas grátis para caçadores de jackpots, cashback para quem gosta de segurança e torneios exclusivos para quem busca grandes prêmios. No cassino ao vivo, você pode aproveitar ofertas especiais com dealers reais transmitidos em alta definição.<br/><br/>Os pagamentos via Pix rápido garantem que seus ganhos cheguem no mesmo dia. A plataforma ainda oferece segurança total com tecnologia de criptografia de ponta.<br/><br/>Seja para apostar em futebol, roleta ou caça-níqueis, as promoções da 5500bet colocam você em vantagem desde o início.",
    },
  },
  "/slots": {
    meta: {
      title: "5500bet Slots | Caça-Níqueis Online com Prêmios Reais",
      description:
        "Jogue nos slots da 5500bet e ganhe jackpots, rodadas grátis e saques via Pix rápido. Diversão e lucros no cassino online.",
    },
    h1: {
      title: "5500bet Slots – Caça-Níqueis Online com Bônus e Jackpots",
      desc: "A 5500bet oferece uma experiência premium para amantes de slots e caça-níqueis online. Com centenas de títulos das melhores desenvolvedoras do mercado, a plataforma garante gráficos de alta qualidade, trilhas sonoras imersivas e recursos de jogo que aumentam suas chances de ganhar.<br/><br/>Entre as opções disponíveis, você encontrará jackpots progressivos, que acumulam prêmios milionários, e rodadas grátis liberadas em promoções semanais. Para jogadores que buscam mais emoção, há slots com recursos especiais como multiplicadores, wilds expansivos e modos bônus interativos.<br/><br/>Além disso, todos os depósitos e retiradas são feitos via Pix rápido, com processamento no mesmo dia, garantindo total praticidade. A segurança da plataforma é assegurada por criptografia avançada, protegendo suas informações e transações.<br/><br/>Seja você um iniciante ou um jogador experiente, os 5500bet Slots oferecem a combinação perfeita de diversão, segurança e grandes oportunidades de lucro.",
    },
  },
  "/jogos": {
    meta: {
      title: "5500bet Jogos | Diversão com Cassino e Apostas",
      description:
        "Descubra os jogos da 5500bet: slots, roleta, blackjack, cassino ao vivo e apostas esportivas. Pix rápido e bônus sempre disponíveis.",
    },
    h1: {
      title: "5500bet Jogos – Diversão e Prêmios em um Só Lugar",
      desc: "Quer jogar muito e ainda ter a chance de ganhar alto? Na 5500bet, você encontra uma seleção de jogos que agrada todos os gostos. Desde slots vibrantes com rodadas grátis até cassino ao vivo com dealers reais, cada partida é uma nova experiência.<br/><br/>Os amantes de jogos clássicos vão se sentir em casa com roleta, blackjack e baccarat, enquanto os fãs de esportes podem apostar ao vivo em partidas do Brasileirão, Champions League e muito mais.<br/><br/>Além de toda a diversão, a 5500bet garante pagamentos rápidos via Pix e promoções frequentes para turbinar suas chances de lucro.<br/><br/>Aqui, você joga com segurança, interage com outros apostadores e aproveita o melhor do mundo dos cassinos online.",
    },
  },
  "/baixar": {
    meta: {
      title: "Baixar 5500bet | Jogue no App Oficial Android e iOS",
      description:
        "Baixe grátis o app oficial 5500bet no seu Android ou iOS. Cassino, slots, esportes e Pix rápido para jogar e sacar com facilidade.",
    },
    h1: {
      title: "Baixar 5500bet – Seu Cassino Online Sempre à Mão",
      desc: "Quer levar o cassino no bolso? Com o app oficial 5500bet, você joga quando e onde quiser. Disponível para Android e iOS, ele oferece toda a experiência da plataforma na palma da mão.<br/><br/>São centenas de slots cheios de efeitos, cassino ao vivo com dealers reais e apostas esportivas que vão do Brasileirão à Champions League.<br/><br/>Além de diversão, o app entrega Pix rápido para saques, bônus de boas-vindas e promoções exclusivas para quem joga pelo aplicativo.<br/><br/>Com interface intuitiva e navegação fluida, é fácil encontrar seus jogos favoritos e apostar com segurança.<br/><br/>Baixar o 5500bet é entrar num mundo de entretenimento e prêmios sem limites.",
    },
  },
  "/sobre": {
    meta: {
      title: "Sobre a 5500bet | Emoção, Prêmios e Apostas Online",
      description:
        "Descubra a 5500bet: cassino, esportes e slots com bônus, jackpots e Pix rápido. Disponível no app Android e iOS.",
    },
    h1: {
      title: "Sobre a 5500bet – Onde a Emoção e os Ganhos se Encontram",
      desc: "Imagine um lugar onde cada rodada, cada aposta e cada clique podem mudar o seu dia. Esse lugar é a 5500bet.<br/><br/>Aqui, o cassino não é apenas um jogo, é uma experiência completa. São slots com jackpots progressivos, cassino ao vivo com dealers simpáticos e profissionais, além de apostas esportivas que vão do Brasileirão até ligas internacionais.<br/><br/>Tudo isso com a conveniência de jogar no seu celular, seja Android ou iOS, e contar com pagamentos via Pix rápido para sacar seus ganhos no mesmo dia.<br/><br/>A 5500bet não é apenas mais uma plataforma, é um espaço onde a tecnologia encontra a emoção. Com suporte 24h, segurança de ponta e promoções constantes, ela transforma cada jogador em parte de uma comunidade vibrante e vencedora.",
    },
    h2: [
      {
        title: "Descubra Tudo Sobre a Plataforma 5500bet",
        desc: "A 5500bet é reconhecida nacionalmente em entretenimento online, oferecendo slots, apostas e campanhas com máxima proteção. Nosso objetivo é garantir diversão responsável, atendimento em português e assistência sempre disponível para todos.",
      },
    ],
  },
  "/registrar": {
    meta: {
      title: "Registrar 5500bet | Comece a Jogar Hoje Mesmo",
      description:
        "Registre-se na 5500bet e ganhe bônus de boas-vindas. Cassino online, apostas esportivas e slots no app Android/iOS com Pix rápido.",
    },
    h1: {
      title: "Registrar 5500bet – Seu Passo para Ganhar Mais",
      desc: "Fazer o registro na 5500bet é simples e rápido, garantindo que você tenha acesso imediato a uma das plataformas mais completas de entretenimento online no Brasil.<br/><br/>Ao criar sua conta, você desbloqueia bônus de boas-vindas, participa de promoções exclusivas e ganha acesso a um catálogo de slots modernos, cassino ao vivo e apostas esportivas em eventos nacionais e internacionais.<br/><br/>O processo é totalmente seguro: basta preencher seus dados, confirmar o e-mail e começar a jogar. Com a 5500bet, você também conta com Pix rápido para depósitos e saques no mesmo dia, além de suporte 24h para qualquer dúvida.<br/><br/>Disponível para Android e iOS, o aplicativo permite que você jogue onde e quando quiser, com interface amigável e navegação intuitiva.<br/><br/>Registrar-se na 5500bet é mais do que criar uma conta: é abrir a porta para um mundo de oportunidades, onde a sorte e a estratégia andam lado a lado.",
    },
    h2: [
      {
        title:
          "Processo Detalhado para Criar Sua Conta na Plataforma 5500bet",
        desc: "Registre-se em minutos e inicie sua jornada com os melhores títulos disponíveis. Aproveite ofertas exclusivas para novos membros e conte com assistência especializada em cada etapa do processo de registro.",
      },
    ],
  },
  "/suporte": {
    meta: {
      title: "5500bet Suporte | Atendimento 24h via Chat e E-mail",
      description:
        "Fale com o suporte 5500bet 24h por chat, e-mail ou app Android/iOS. Atendimento rápido e seguro para cassinos, slots e apostas esportivas.",
    },
    h1: {
      title: "5500bet Suporte – Atendimento Rápido e Confiável",
      desc: "O suporte 5500bet é um dos mais eficientes do mercado, oferecendo atendimento 24 horas por dia para garantir que você tenha sempre a melhor experiência na plataforma.<br/><br/>Seja para esclarecer dúvidas sobre slots, cassino ao vivo, apostas esportivas ou questões relacionadas a depósitos e saques via Pix rápido, a equipe está sempre pronta para ajudar.<br/><br/>Os canais disponíveis incluem chat ao vivo, e-mail e suporte diretamente pelo aplicativo Android ou iOS. O atendimento é ágil, seguro e conduzido por profissionais treinados para resolver qualquer solicitação de forma objetiva.<br/><br/>Com a 5500bet, você não está sozinho. Seja qual for a sua dúvida — desde como registrar sua conta até resgatar bônus e participar de promoções — o suporte está a um clique de distância.",
    },
    h2: [
      {
        title: "Suporte 24 Horas na Plataforma 5500bet",
        desc: "Nossa equipe está sempre disponível para auxiliar, em português, com qualquer dúvida sobre sua experiência na 5500bet. Receba respostas rápidas e orientações precisas para aproveitar todos os recursos da plataforma.",
      },
    ],
  },
  "/login": {
    meta: {
      title: "5500bet Login | Entre e Comece a Ganhar Hoje",
      description:
        "Entre no login 5500bet e aproveite slots, cassino ao vivo e esportes. Depósitos e saques via Pix no mesmo dia. App Android/iOS disponível.",
    },
    h1: {
      title: "5500bet Login – Seu Acesso ao Mundo das Apostas",
      desc: "O login 5500bet é o início da sua jornada rumo a grandes prêmios e experiências emocionantes. Ao entrar, você terá acesso imediato a slots cheios de bônus, cassino ao vivo com dealers reais e apostas esportivas com odds competitivas.<br/><br/>Seja pelo site ou pelo aplicativo oficial para Android e iOS, o login é rápido e seguro. Você pode depositar via Pix e receber seus ganhos no mesmo dia. Além disso, jogadores logados participam automaticamente de promoções e campanhas exclusivas, aumentando suas chances de vitória.<br/><br/>Mais do que uma plataforma de jogos, a 5500bet é um espaço onde cada aposta pode ser a sua próxima grande conquista.",
    },
    h2: [
      {
        title: "Acesse com Segurança e Rapidez na Plataforma 5500bet",
        desc: "Acesse sua conta em instantes pelo site oficial da 5500bet. Com tecnologia avançada, seus dados ficam seguros e você aproveita todos os recursos com total tranquilidade.",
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
