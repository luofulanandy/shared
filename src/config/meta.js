// Meta configuration for all pages
export const metaConfig = {
  home: {
    title: "36t.com – Cassino Online da 36t no Brasil",
    description:
      "Jogue no 36t.com, o cassino online da 36t no Brasil. Slots, roleta, blackjack e bônus exclusivos com segurança e diversão.",
  },
  promocoes: {
    title: "36t.com – Promoções e Ofertas do Cassino 36t",
    description:
      "Acesse o 36t.com – Promoções imperdíveis da 36t com bônus de boas-vindas, cashback e ofertas especiais para cassino e apostas.",
  },
  slots: {
    title: "36t.com Slots – Caça-Níqueis Online da 36t",
    description:
      "No 36t.com Slots você encontra caça-níqueis online com bônus, rodadas grátis e jackpots progressivos em um cassino seguro no Brasil.",
  },
  jogos: {
    title: "36t.com Jogos – Diversão Online e Bônus Especiais",
    description:
      "Descubra o 36t.com Jogos. Diversão online com slots, cassino ao vivo, blackjack e esportes. Bônus e promoções exclusivas da 36t.",
  },
  baixar: {
    title: "Baixar 36t.com App – Instale Agora no Seu Celular",
    description:
      "Baixe o app 36t.com e jogue cassinos, slots e esportes no seu celular com rapidez e segurança. Download fácil para Android e iOS.",
  },
  sobre: {
    title: "36t.com – Sobre a 36t e Sua Plataforma de Jogos",
    description:
      "Descubra a história da 36t.com, líder em jogos online. Slots, pôquer, esportes e promoções exclusivas com total segurança.",
  },
  registrar: {
    title: "Registrar 36t.com – Cadastre-se na 36t com Segurança",
    description:
      "Crie sua conta na 36t.com em poucos minutos. Registrar 36t.com é rápido, seguro e dá acesso a cassino, slots e apostas esportivas exclusivas.",
  },
  suporte: {
    title: "Suporte – 36t.com | Ajuda e Atendimento 24h",
    description:
      "Acesse o Suporte – 36t.com e receba ajuda 24h em português. Atendimento para depósitos, jogos, bônus e cadastro na 36t.",
  },
  login: {
    title: "36t.com Login – Entrar na Plataforma 36t",
    description:
      "Use o 36t.com Login para acessar rapidamente sua conta, apostar em esportes e aproveitar cassino online, bônus e promoções da 36t.",
  },
  notFound: {
    title: "Página Não Encontrada – 36t.com",
    description:
      "A página que você está procurando não foi encontrada. Volte para a página inicial da 36t.com.",
  },
};

// Helper function to get meta by route path
export const getMetaByPath = (path) => {
  
  if (path === "/") {
    return metaConfig.home;
  }
  
  // Handle paths with /36t- prefix
  if (path.startsWith("/36t-")) {
    const cleanPath = path.replace("/36t-", "");
    const result = metaConfig[cleanPath] || metaConfig.notFound;
    return result;
  }
  
  // Handle paths without /36t- prefix (fallback)
  const cleanPath = path.replace("/", "");
  const result = metaConfig[cleanPath] || metaConfig.notFound;
  return result;
};

// Helper function to get meta by route name
export const getMetaByName = (name) => {
  const nameMap = {
    "Página Inicial": "home",
    Promoções: "promocoes",
    Slots: "slots",
    Jogos: "jogos",
    Baixar: "baixar",
    Sobre: "sobre",
    Registrar: "registrar",
    Suporte: "suporte",
    Login: "login",
    NotFound: "notFound",
  };

  const key = nameMap[name];
  return metaConfig[key] || metaConfig.notFound;
};
