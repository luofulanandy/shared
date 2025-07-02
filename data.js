// function redesign => change all text, same words count just in diff expression and diff number


// Donts
// 1. have casino or slots text in title, but in desc is ok
// 2. title shouldn't be about: security, more about rewards and prices
const cardData = [
  {
    title: "Ganhe Grandes Prêmios",
    desc: "No Cassino j1, você pode conquistar prêmios incríveis em jogos modernos e emocionantes. Aproveite uma experiência cheia de oportunidades, com sorteios, jackpots e recompensas diárias que tornam cada momento único e cheio de emoção.",
  },
  {
    title: "Bônus em Dobro para Novos Jogadores",
    desc: "Receba bônus exclusivos ao se cadastrar e fazer seu primeiro depósito. O Cassino j1 oferece promoções especiais para novos usuários, aumentando suas chances de ganhar logo nos primeiros jogos e aproveitando ao máximo cada rodada.",
  },
  {
    title: "Rodadas Grátis Toda Semana",
    desc: "Participe de promoções semanais e ganhe rodadas grátis em slots selecionados. Descubra novos jogos, experimente diferentes temas e aumente suas chances de vitória sem gastar mais, aproveitando as melhores oportunidades do Cassino j1.",
  },
  {
    title: "Cashback Garantido nas Suas Apostas",
    desc: "Receba parte do seu dinheiro de volta com o sistema de cashback do Cassino j1. Mesmo quando a sorte não ajudar, você continua jogando com benefícios exclusivos e mais chances de recuperar e multiplicar seus ganhos.",
  },
  {
    title: "Torneios com Prêmios Especiais",
    desc: "Entre em torneios emocionantes e dispute prêmios exclusivos contra outros jogadores. Suba no ranking, mostre suas habilidades e conquiste recompensas únicas em eventos especiais promovidos regularmente na plataforma.",
  },
  {
    title: "Promoções Surpresa Todos os Meses",
    desc: "Fique atento às promoções mensais do Cassino j1, com ofertas relâmpago, sorteios e bônus inesperados. Cada mês traz novas oportunidades para aumentar seus ganhos e viver experiências ainda mais emocionantes.",
  },
  {
    title: "Clube VIP com Vantagens Exclusivas",
    desc: "Ao se tornar um membro VIP, você recebe benefícios diferenciados, como atendimento personalizado, bônus maiores e acesso antecipado a promoções. O Cassino j1 valoriza seus jogadores mais fiéis com recompensas especiais.",
  },
  {
    title: "Comunidade de Vencedores",
    desc: "Junte-se a uma comunidade ativa de jogadores, compartilhe conquistas e participe de desafios coletivos. O Cassino j1 incentiva a interação e celebra cada vitória, tornando a experiência ainda mais divertida e social.",
  },
  {
    title: "Diversão Responsável e Segura",
    desc: "Aproveite todos os benefícios do Cassino j1 com responsabilidade. Ferramentas de controle, limites personalizados e suporte especializado garantem entretenimento saudável, promovendo práticas seguras e assistência sempre que necessário.",
  },
];

// title: 20 words, desc, 200 words
const text = {
  featuredGames: [
    {
      title:
        "Descubra os slots mais inovadores e emocionantes para transformar cada giro em uma experiência inesquecível na j1.",
      desc: `Na j1, a inovação é constante: nossa seleção de slots é cuidadosamente escolhida para proporcionar aos jogadores uma experiência visual e sonora de altíssimo nível. Cada título é desenvolvido por provedores renomados, trazendo gráficos 3D impressionantes, trilhas sonoras envolventes e mecânicas de jogo que vão além do tradicional. Você encontrará desde aventuras mitológicas e jornadas épicas até temas modernos e divertidos, todos com recursos especiais como rodadas grátis, multiplicadores e jackpots progressivos. Nossa plataforma é atualizada regularmente com os lançamentos mais aguardados do mercado, garantindo que você sempre tenha novidades para explorar. Além disso, os slots da j1 são otimizados para todos os dispositivos, permitindo que você jogue com fluidez no computador, tablet ou smartphone. Aproveite promoções exclusivas, torneios de slots e rankings semanais para desafiar outros jogadores e conquistar prêmios incríveis. Na j1, cada giro é uma nova chance de se surpreender, ganhar recompensas e viver momentos de pura diversão e adrenalina, seja você um novato ou um entusiasta experiente de slots.`,
    },
    {
      title:
        "A cada semana, novas oportunidades de vitória com slots temáticos, bônus especiais e jackpots progressivos aguardam por você.",
      desc: `A emoção nunca para na j1: toda semana, adicionamos novos slots temáticos para manter sua experiência sempre renovada e empolgante. Nossos jogos são desenvolvidos com tecnologia de ponta, oferecendo animações realistas, efeitos visuais de tirar o fôlego e funcionalidades inovadoras, como rodadas bônus interativas e símbolos wild expansivos. Os jackpots progressivos aumentam a cada aposta, criando a expectativa de grandes vitórias a qualquer momento. Para os fãs de desafios, promovemos torneios exclusivos onde você pode competir com outros jogadores e subir no ranking para ganhar prêmios em dinheiro, giros grátis e bônus de recarga. Nossa equipe de curadoria garante que cada slot ofereça não só diversão, mas também chances reais de ganhos, com RTPs competitivos e transparência total. Descubra slots inspirados em filmes, culturas, mitologia e muito mais, todos disponíveis em uma interface intuitiva e segura. Na j1, cada semana é uma nova aventura, repleta de oportunidades para transformar sua sorte em grandes conquistas.`,
    },
  ],
  whyChoose: [
    {
      title:
        "Ganhe bônus exclusivos, participe de promoções diárias e aproveite uma plataforma feita para premiar você de verdade.",
      desc: `A j1 foi criada para quem busca mais do que apenas jogos: aqui, cada jogador é valorizado com uma série de benefícios exclusivos. Desde o momento do cadastro, você já recebe bônus de boas-vindas generosos para começar sua jornada com o pé direito. Nossa plataforma oferece promoções diárias, cashback, sorteios e desafios semanais, garantindo que sempre haja uma nova oportunidade de ganhar. O programa de fidelidade recompensa sua dedicação com prêmios crescentes, acesso antecipado a lançamentos e atendimento VIP. Além disso, a j1 investe em tecnologia de ponta para garantir transações rápidas, seguras e total transparência em todas as operações. Nossa equipe de suporte está disponível 24 horas por dia para ajudar com qualquer dúvida, tornando sua experiência ainda mais tranquila. Junte-se à comunidade j1, participe de torneios exclusivos e descubra por que somos referência em entretenimento, inovação e premiação no universo dos cassinos online.`,
    },
    {
      title:
        "Junte-se à comunidade j1 e viva a emoção de grandes vitórias, recompensas constantes e suporte dedicado em todos os momentos.",
      desc: `Na j1, você não está sozinho: nossa comunidade é formada por jogadores apaixonados, sempre prontos para compartilhar dicas, celebrar conquistas e participar de eventos especiais. Organizamos torneios regulares, desafios coletivos e rankings que estimulam a competição saudável e premiam os melhores desempenhos. O ambiente é seguro, transparente e pensado para proporcionar diversão sem preocupações, com ferramentas de controle de jogo responsável e limites personalizados. Nossa equipe de suporte é treinada para oferecer atendimento ágil e eficiente, disponível 24/7 para resolver qualquer questão. Além disso, a j1 investe em campanhas promocionais frequentes, giros grátis, bônus surpresa e cashback, tornando cada visita ao site uma nova oportunidade de ganhar. Venha fazer parte de uma plataforma que valoriza seus jogadores, incentiva a interação e transforma cada aposta em uma experiência memorável de entretenimento e recompensa.`,
    },
  ],
  signUpNow: {
    title: "Cadastre-se e Ganhe Bônus de Boas-Vindas!",
    desc: "Junte-se à j1 Cassino agora e aproveite promoções exclusivas para novos jogadores.",
  },
};

export { cardData, text };
