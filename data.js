// prompt: redesign => change all text, same words count just in diff expression and diff number

// Donts
// 1. have casino or slots text in title, but in desc is ok
// 2. title shouldn't be about: security, more about rewards and prices
const ldJson = JSON.parse(document.getElementById("j1-ldjson").textContent);

export const cardData = [
  {
    title: ldJson.name,
    desc: ldJson.description,
  },
  {
    title: "Vantagens Exclusivas para Novos Usuários",
    desc: "Receba benefícios diferenciados ao se cadastrar e fazer seu primeiro depósito. O J1.com oferece promoções especiais para iniciantes, ampliando suas oportunidades de sucesso desde as primeiras partidas e aproveitando cada jogada ao máximo.",
  },
  {
    title: "Giros Grátis em Diversos Títulos",
    desc: "Participe de campanhas semanais e conquiste rodadas grátis em jogos selecionados. Experimente novos lançamentos, explore estilos variados e aumente suas chances de vitória sem custos extras, aproveitando os melhores benefícios do J1.",
  },
  {
    title: "Cashback em Todas as Apostas",
    desc: "Recupere parte do valor apostado com o sistema de cashback do J1. Mesmo quando a sorte não estiver ao seu lado, você continua jogando com vantagens exclusivas e mais oportunidades de recuperar e multiplicar seus ganhos.",
  },
  {
    title: "Torneios com Prêmios Especiais",
    desc: "Participe de competições emocionantes e dispute recompensas únicas com outros jogadores. Suba no ranking, demonstre suas habilidades e conquiste prêmios diferenciados em eventos promovidos regularmente na plataforma.",
  },
  {
    title: "Promoções Surpresa Mensais",
    desc: "Fique atento às campanhas mensais do J1, com ofertas relâmpago, sorteios e bônus inesperados. Cada mês traz novas oportunidades para aumentar seus ganhos e viver experiências ainda mais empolgantes.",
  },
  {
    title: "Clube VIP com Benefícios Exclusivos",
    desc: "Ao se tornar VIP, você recebe vantagens diferenciadas, como atendimento personalizado, bônus maiores e acesso antecipado a promoções. O J1.com reconhece seus jogadores mais fiéis com recompensas especiais.",
  },
  {
    title: "Comunidade de Vencedores",
    desc: "Participe de uma comunidade ativa de jogadores, compartilhe conquistas e entre em desafios coletivos. O J1.com incentiva a interação e celebra cada vitória, tornando a experiência ainda mais divertida e social.",
  },
  {
    title: "Diversão Segura e Responsável",
    desc: "Aproveite todos os benefícios do J1.com com responsabilidade. Ferramentas de controle, limites personalizados e suporte especializado garantem entretenimento saudável, promovendo práticas seguras e assistência sempre que necessário.",
  },
];

// title: 20 words, desc, 200 words
export const text = {
  featuredGames: [
    {
      title:
        "Descubra jogos inovadores e criativos para transformar cada rodada em uma experiência inesquecível na J1.",
      desc: `Na J1, a inovação é essencial: nossa seleção de jogos foi criada para proporcionar aos usuários uma experiência visual e sonora de altíssimo padrão. Cada título é desenvolvido por empresas reconhecidas, trazendo gráficos modernos, trilhas sonoras envolventes e mecânicas de jogo que fogem do comum. Você encontrará desde aventuras históricas e jornadas fantásticas até temas atuais e divertidos, todos com recursos especiais como rodadas extras, multiplicadores e prêmios progressivos. Nossa plataforma é atualizada frequentemente com os lançamentos mais aguardados do setor, garantindo que você sempre tenha novidades para experimentar. Além disso, os jogos da J1.com são otimizados para todos os dispositivos, permitindo que você jogue com fluidez no computador, tablet ou celular. Aproveite promoções exclusivas, torneios e rankings semanais para desafiar outros jogadores e conquistar prêmios incríveis. Na J1, cada rodada é uma nova chance de se surpreender, ganhar recompensas e viver momentos de pura diversão e emoção, seja você um iniciante ou um entusiasta experiente de jogos.`,
    },
    {
      title:
        "A cada semana, novas oportunidades de vitória com jogos temáticos, bônus exclusivos e prêmios progressivos aguardam por você.",
      desc: `A emoção nunca para na J1: semanalmente, adicionamos novos jogos temáticos para manter sua experiência sempre renovada e empolgante. Nossos títulos são desenvolvidos com tecnologia de ponta, oferecendo animações realistas, efeitos visuais impressionantes e funcionalidades inovadoras, como rodadas bônus interativas e símbolos especiais. Os prêmios progressivos aumentam a cada aposta, criando a expectativa de grandes conquistas a qualquer momento. Para os fãs de desafios, promovemos torneios exclusivos onde você pode competir com outros jogadores e subir no ranking para ganhar prêmios em dinheiro, giros grátis e bônus de recarga. Nossa equipe de curadoria garante que cada jogo ofereça não só diversão, mas também chances reais de ganhos, com RTPs competitivos e transparência total. Descubra jogos inspirados em filmes, culturas, mitologia e muito mais, todos disponíveis em uma interface intuitiva e segura. Na J1, cada semana é uma nova aventura, cheia de oportunidades para transformar sua sorte em grandes conquistas.`,
    },
  ],
  whyChoose: [
    {
      title:
        "Aproveite bônus exclusivos, participe de campanhas diárias e desfrute de uma plataforma feita para premiar você de verdade.",
      desc: `A J1.com foi criada para quem busca mais do que apenas jogos: aqui, cada usuário é valorizado com uma série de benefícios exclusivos. Desde o momento do cadastro, você já recebe bônus de boas-vindas generosos para começar sua jornada com o pé direito. Nossa plataforma oferece campanhas diárias, cashback, sorteios e desafios semanais, garantindo que sempre haja uma nova oportunidade de ganhar. O programa de fidelidade recompensa sua dedicação com prêmios crescentes, acesso antecipado a lançamentos e atendimento VIP. Além disso, a J1.com investe em tecnologia de ponta para garantir transações rápidas, seguras e total transparência em todas as operações. Nossa equipe de suporte está disponível 24 horas por dia para ajudar com qualquer dúvida, tornando sua experiência ainda mais tranquila. Junte-se à comunidade J1, participe de torneios exclusivos e descubra por que somos referência em entretenimento, inovação e premiação no universo dos jogos online.`,
    },
    {
      title:
        "Faça parte da comunidade J1.com e viva a emoção de grandes conquistas, recompensas constantes e suporte dedicado em todos os momentos.",
      desc: `Na J1, você não está sozinho: nossa comunidade é formada por usuários apaixonados, sempre prontos para compartilhar dicas, celebrar conquistas e participar de eventos especiais. Organizamos torneios regulares, desafios coletivos e rankings que estimulam a competição saudável e premiam os melhores desempenhos. O ambiente é seguro, transparente e pensado para proporcionar diversão sem preocupações, com ferramentas de controle de jogo responsável e limites personalizados. Nossa equipe de suporte é treinada para oferecer atendimento ágil e eficiente, disponível 24/7 para resolver qualquer questão. Além disso, a J1.com investe em campanhas promocionais frequentes, giros grátis, bônus surpresa e cashback, tornando cada visita ao site uma nova oportunidade de ganhar. Venha fazer parte de uma plataforma que valoriza seus usuários, incentiva a interação e transforma cada aposta em uma experiência memorável de entretenimento e recompensa.`,
    },
  ],
  signUpNow: {
    title: "Cadastre-se e Garanta Bônus de Boas-Vindas!",
    desc: "Junte-se à J1.com agora e aproveite campanhas exclusivas para novos participantes.",
  },
};

export const faq = [
  {
    title: "Como funcionam os jogos de slot online?",
    description:
      "Antes de começar, o jogador define o valor da aposta usando os botões “+” e “–” presentes na maioria das slots. Cada máquina tem suas próprias características, e algumas oferecem mais possibilidades de prêmio. Normalmente, em slots com múltiplas linhas de pagamento, apostar em todas as linhas significa multiplicar o valor por linha pelo número total de linhas. Quanto mais linhas forem ativadas, maior será o valor apostado, mas também aumentam as chances de ganhar.",
  },
  {
    title: "É possível jogar slots no celular?",
    description:
      "Nossos jogos funcionam perfeitamente em diferentes dispositivos, mantendo a qualidade e as funcionalidades. Basta acessar pelo smartphone ou tablet para curtir seus slots favoritos, com gráficos de alta definição e desempenho igual ao do computador.",
  },
  {
    title: "Os slots online são confiáveis?",
    description:
      "Na J1, a proteção dos nossos usuários é prioridade máxima. Utilizamos sistemas de segurança e criptografia sempre atualizados para garantir sua tranquilidade. Sua privacidade é essencial, e só trabalhamos com parceiros confiáveis. Assim, você pode jogar com confiança, sabendo que sua segurança está garantida.",
  },
  {
    title: "Quais slots fazem mais sucesso?",
    description:
      "Algumas máquinas de slot são constantemente as favoritas dos jogadores. No NetBet, os títulos mais jogados incluem: Starburst da NetEnt; Book of Dead, Fire Joker e Legacy of Dead da Play’n GO; Shining Crown da Amusnet; Wolf Gold da Pragmatic Play; Book of Immortals da iSoftBet.",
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
      "Os bônus em cassinos online aumentam as chances de vitória dos jogadores. No J1, há várias promoções disponíveis. Para aproveitá-las ao máximo, é importante entender as regras, como o rollover. Por exemplo, um bônus de 100 reais com exigência de 30x requer apostas totais de 3.000 reais antes de liberar o saque.",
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
      "A opção de jogar gratuitamente no J1.comé ideal para aprender e se divertir sem riscos financeiros. Você pode testar diferentes jogos, entender as regras e experimentar estratégias antes de apostar dinheiro real. Aproveite para ganhar confiança e explorar vários estilos e modos sem limitações.",
  },
  {
    icon: "Wallet",
    title: "Quais métodos de pagamento estão disponíveis?",
    description:
      "A praticidade e a segurança nas transações são essenciais. No J1, você pode escolher entre cartões, transferências bancárias ou carteiras digitais. O site utiliza tecnologia avançada para proteger suas operações. Fique atento ao tempo de processamento e possíveis taxas para selecionar a melhor opção para depósitos e saques.",
  },
  {
    icon: "Headphones",
    title: "Como funciona o suporte ao cliente?",
    description:
      "O suporte ao cliente do J1.comestá sempre pronto para ajudar em qualquer situação. Você pode entrar em contato por chat, e-mail ou telefone e receberá um atendimento ágil e eficiente. Conte com a equipe para esclarecer dúvidas sobre pagamentos, promoções ou funcionamento dos jogos sempre que precisar.",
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
      desc: "Receba suporte dedicado e acesso antecipado a promoções especiais reservadas para membros VIP.",
    },
    {
      icon: "Star",
      title: "Bônus Exclusivos",
      desc: "Aproveite bônus diferenciados, cashback ampliado e recompensas únicas em cada etapa do seu progresso.",
    },
    {
      icon: "Gem",
      title: "Eventos Privados",
      desc: "Participe de torneios e eventos exclusivos, com prêmios e experiências reservadas apenas para VIPs.",
    },
  ],
};

export const carnavalExperience = {
  title: "✨Experiência de Carnaval",
  desc: "Mergulhe na energia contagiante do Carnaval! Viva momentos únicos, repletos de alegria, cores e experiências inesquecíveis, tudo na J1.com.",
  highlights: [
    {
      icon: "PartyPopper",
      title: "Alegria sem limites",
      desc: "Sinta a vibração do Carnaval com festas, prêmios e diversão garantida para todos os jogadores.",
    },
    {
      icon: "Music",
      title: "Música e Ritmo",
      desc: "Entre no clima com trilhas sonoras animadas e efeitos especiais que trazem a energia do samba e do axé.",
    },
    {
      icon: "Users",
      title: "Comunidade Unida",
      desc: "Participe de eventos coletivos, desafios e promoções exclusivas para celebrar junto com outros jogadores.",
    },
    {
      icon: "Confetti",
      title: "Premiações Especiais",
      desc: "Aproveite sorteios e bônus exclusivos durante o Carnaval, com chances extras de ganhar.",
    },
    {
      icon: "Ticket",
      title: "Acesso VIP",
      desc: "Garanta seu lugar em eventos e promoções limitadas, reservadas para participantes do Carnaval Experience.",
    },
  ],
};

export const gamesSection = {
  title: "Categorias de Jogos",
  desc: "Descubra as diversas categorias de jogos disponíveis na J1.com e encontre a experiência perfeita para o seu perfil. Em Jogos de Mesa, você pode desafiar suas habilidades em clássicos como roleta, blackjack e bacará, aproveitando estratégias e emoção a cada rodada. No universo dos E-sports, mergulhe em competições eletrizantes e torne-se parte da comunidade gamer. Os Jogos para Celular oferecem praticidade e diversão em qualquer lugar, com títulos otimizados para dispositivos móveis. E, em Favoritos, reúna os jogos que mais gosta para acesso rápido e personalizado. Explore, jogue e vença!",
  categories: [
    {
      icon: "Dice3",
      title: "Jogos de Mesa",
      desc: "Desafie suas habilidades em clássicos como roleta, blackjack e bacará, com gráficos modernos e mesas interativas. Aproveite bônus exclusivos, torneios especiais e uma comunidade ativa pronta para compartilhar dicas. Venha viver a tradição dos cassinos com inovação e segurança na J1.com!"
    },
    {
      icon: "Gamepad2",
      title: "E-sports",
      desc: "Aposte em grandes torneios de jogos como League of Legends, Dota 2 e CS:GO. Acompanhe partidas ao vivo, participe de promoções exclusivas e aproveite uma plataforma segura para suas apostas. Na J1.com, a emoção dos E-sports está ao seu alcance!"
    },
    {
      icon: "Smartphone",
      title: "Jogos para Celular",
      desc: "Jogue onde e quando quiser com títulos otimizados para dispositivos móveis. Descubra lançamentos frequentes, bônus especiais e uma experiência personalizada. Acesse seus jogos favoritos com facilidade e segurança, e compartilhe a diversão com amigos!"
    },
    {
      icon: "Star",
      title: "Favoritos",
      desc: "Tenha acesso rápido aos jogos que mais gosta. Adicione títulos à sua lista personalizada, acompanhe novidades e aproveite promoções especiais. Com a J1.com, tudo o que você curte está pronto para ser explorado a qualquer momento!"
    }
  ]
};

export const promotionCards = [
  {
    emoji: "💸",
    title: "Bônus de 150% até R$1.500",
    desc: "Aproveite um bônus incrível no seu primeiro depósito na J1.com."
  },
  {
    emoji: "🎰",
    title: "Mais de 300 Giros Grátis",
    desc: "Desfrute de giros gratuitos em slots especiais selecionados para você."
  },
  {
    emoji: "🔄",
    title: "Cashback de 10%",
    desc: "Receba parte das suas apostas de volta durante a primeira semana de jogo."
  },
  {
    emoji: "🏆",
    title: "Bilhete Dourado",
    desc: "Participe de sorteios exclusivos e concorra a prêmios especiais toda semana."
  },
  {
    emoji: "⭐",
    title: "VIP Experience",
    desc: "Tenha acesso a promoções VIP, atendimento personalizado e recompensas exclusivas para membros fiéis."
  },
  {
    emoji: "🎁",
    title: "Bônus Surpresa",
    desc: "Receba bônus inesperados em datas comemorativas e eventos especiais na J1.com."
  }
];
