import { createRouter, createWebHistory } from "vue-router";
import NotFoundPage from "../pages/NotFoundPage.vue";
import HomePage from "../pages/HomePage.vue";
import PromotionsPage from "../pages/PromotionsPage.vue";
import DownloadPage from "../pages/DownloadPage.vue";
import AboutPage from "../pages/AboutPage.vue";
import RegisterPage from "../pages/RegisterPage.vue";
import LoginPage from "../pages/LoginPage.vue";
import SlotPage from "../pages/SlotPage.vue";
import GamesPage from "../pages/GamesPage.vue";
import SupportPage from "../pages/SupportPage.vue";
import ServicesPage from "../pages/ServicesPage.vue";
import { addAlt } from "../utils/global";

// path用 ASCII 編碼  name用原文 顯示在Navbar用
export const routes = [
  {
    path: "/",
    name: "Página Inicial",
    meta: { 
      showNav: true,
      title: "36t.com – Cassino Online da 36t no Brasil",
      description: "Jogue no 36t.com, o cassino online da 36t no Brasil. Slots, roleta, blackjack e bônus exclusivos com segurança e diversão."
    },
    component: HomePage,
  },
  // {
  //   path: "/products",
  //   name: "Products",
  //   component: ProductPage,
  // },
  // 含圖片卡片頁面
  {
    path: "/promocoes",
    name: "Promoções",
    meta: { 
      showNav: true,
      title: "36t.com – Promoções e Ofertas do Cassino 36t",
      description: "Acesse o 36t.com – Promoções imperdíveis da 36t com bônus de boas-vindas, cashback e ofertas especiais para cassino e apostas."
    },
    component: PromotionsPage,
  },
  {
    path: "/slots",
    name: "Slots",
    meta: { 
      showNav: true,
      title: "36t.com Slots – Caça-Níqueis Online da 36t",
      description: "No 36t.com Slots você encontra caça-níqueis online com bônus, rodadas grátis e jackpots progressivos em um cassino seguro no Brasil."
    },
    component: SlotPage,
  },
  {
    path: "/jogos",
    name: "Jogos",
    meta: { 
      showNav: true,
      title: "36t.com Jogos – Diversão Online e Bônus Especiais",
      description: "Descubra o 36t.com Jogos. Diversão online com slots, cassino ao vivo, blackjack e esportes. Bônus e promoções exclusivas da 36t."
    },
    component: GamesPage,
  },
  // 不圖片卡片頁面
  {
    path: "/baixar",
    name: "Baixar",
    meta: { 
      showNav: true,
      title: "Baixar 36t.com App – Instale Agora no Seu Celular",
      description: "Baixe o app 36t.com e jogue cassinos, slots e esportes no seu celular com rapidez e segurança. Download fácil para Android e iOS."
    },
    component: DownloadPage,
  },
  {
    path: "/sobre",
    name: "Sobre",
    meta: { 
      showNav: true,
      title: "36t.com – Sobre a 36t e Sua Plataforma de Jogos",
      description: "Descubra a história da 36t.com, líder em jogos online. Slots, pôquer, esportes e promoções exclusivas com total segurança."
    },
    component: AboutPage,
  },
  {
    path: "/registrar",
    name: "Registrar",
    meta: { 
      showNav: true,
      title: "Registrar 36t.com – Cadastre-se na 36t com Segurança",
      description: "Crie sua conta na 36t.com em poucos minutos. Registrar 36t.com é rápido, seguro e dá acesso a cassino, slots e apostas esportivas exclusivas."
    },
    component: RegisterPage,
  },
  {
    path: "/suporte",
    name: "Suporte",
    meta: { 
      showNav: true,
      title: "Suporte – 36t.com | Ajuda e Atendimento 24h",
      description: "Acesse o Suporte – 36t.com e receba ajuda 24h em português. Atendimento para depósitos, jogos, bônus e cadastro na 36t."
    },
    component: SupportPage,
  },
  {
    path: "/login",
    name: "Login",
    meta: { 
      showNav: true,
      title: "36t.com Login – Entrar na Plataforma 36t",
      description: "Use o 36t.com Login para acessar rapidamente sua conta, apostar em esportes e aproveitar cassino online, bônus e promoções da 36t."
    },
    component: LoginPage,
  },
  // services
  // {
  //   path: "/servicos",
  //   name: "Serviços",
  //   meta: { showNav: true },
  //   component: ServicesPage,
  // },
  // Catch-all route for undefined paths 必須放最後
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    meta: { 
      showNav: false,
      title: "",
      description: ""
    },
    component: NotFoundPage,
  },
];
routes.forEach((route) => {
  if (route.path === "/" || route.path.includes("pathMatch")) return;
  // for SEO
  route.path = "/36t-" + route.path.substring(1);
});

// SPA 寫法
/* 
export const router = createRouter({
  history: createWebHistory(),
  routes,
});
// router.beforeEach((to, from, next) => {
// If the path does not end with .html and is not the root, redirect to .html version
//   // # Original
//   //   if (to.path !== "/" && !to.path.endsWith(".html")) {
//   //     next({
//   //       path: decodeURIComponent(to.path),
//   //       query: to.query,
//   //       hash: to.hash,
//   //     });
//   //   } else {
//   //     next();
//   //   }
// });

 */
export function onRouterAfterEach(router) {
  addAlt("36t.com");
  // console.log("upd alt");
}
