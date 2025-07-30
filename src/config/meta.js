// Meta configuration for all pages
export const metaConfig = {
  home: {
    title: "3ss.com – Cassino Online da 3ss no Brasil",
    description:
      "Jogue no 3ss.com, o cassino online da 3ss no Brasil. Slots, roleta, blackjack e bônus exclusivos com segurança e diversão.",
  },
  promocoes: {
    title: "3ss.com – Promoções e Ofertas do Cassino 3ss",
    description:
      "Acesse o 3ss.com – Promoções imperdíveis da 3ss com bônus de boas-vindas, cashback e ofertas especiais para cassino e apostas.",
  },
  slots: {
    title: "3ss.com Slots – Caça-Níqueis Online da 3ss",
    description:
      "No 3ss.com Slots você encontra caça-níqueis online com bônus, rodadas grátis e jackpots progressivos em um cassino seguro no Brasil.",
  },
  jogos: {
    title: "3ss.com Jogos – Diversão Online e Bônus Especiais",
    description:
      "Descubra o 3ss.com Jogos. Diversão online com slots, cassino ao vivo, blackjack e esportes. Bônus e promoções exclusivas da 3ss.",
  },
  baixar: {
    title: "Baixar 3ss.com App – Instale Agora no Seu Celular",
    description:
      "Baixe o app 3ss.com e jogue cassinos, slots e esportes no seu celular com rapidez e segurança. Download fácil para Android e iOS.",
  },
  sobre: {
    title: "3ss.com – Sobre a 3ss e Sua Plataforma de Jogos",
    description:
      "Descubra a história da 3ss.com, líder em jogos online. Slots, pôquer, esportes e promoções exclusivas com total segurança.",
  },
  registrar: {
    title: "Registrar 3ss.com – Cadastre-se na 3ss com Segurança",
    description:
      "Crie sua conta na 3ss.com em poucos minutos. Registrar 3ss.com é rápido, seguro e dá acesso a cassino, slots e apostas esportivas exclusivas.",
  },
  suporte: {
    title: "Suporte – 3ss.com | Ajuda e Atendimento 24h",
    description:
      "Acesse o Suporte – 3ss.com e receba ajuda 24h em português. Atendimento para depósitos, jogos, bônus e cadastro na 3ss.",
  },
  login: {
    title: "3ss.com Login – Entrar na Plataforma 3ss",
    description:
      "Use o 3ss.com Login para acessar rapidamente sua conta, apostar em esportes e aproveitar cassino online, bônus e promoções da 3ss.",
  },
  notFound: {
    title: "Página Não Encontrada – 3ss.com",
    description:
      "A página que você está procurando não foi encontrada. Volte para a página inicial da 3ss.com.",
  },
};

// Helper function to get meta by route path
export const getMetaByPath = (path) => {
  console.log('getMetaByPath called with path:', path);
  
  if (path === "/") {
    console.log('Returning home meta');
    return metaConfig.home;
  }
  
  // Handle paths with /3ss- prefix
  if (path.startsWith("/3ss-")) {
    const cleanPath = path.replace("/3ss-", "");
    console.log('Path starts with /3ss-, cleanPath:', cleanPath);
    const result = metaConfig[cleanPath] || metaConfig.notFound;
    console.log('Found meta for cleanPath:', cleanPath, 'Result:', result.title);
    return result;
  }
  
  // Handle paths without /3ss- prefix (fallback)
  const cleanPath = path.replace("/", "");
  console.log('Path without /3ss- prefix, cleanPath:', cleanPath);
  const result = metaConfig[cleanPath] || metaConfig.notFound;
  console.log('Found meta for cleanPath:', cleanPath, 'Result:', result.title);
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
