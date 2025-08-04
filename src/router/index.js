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
import { routeTextMap } from "../data";
 
// path用 ASCII 編碼  name用原文 顯示在Navbar用
export const routes = [
  {
    path: "/",
    name: "Página Inicial",
    meta: {
      showNav: true,
    },
    component: HomePage,
  },
  // {
  //   path: "/products",
  //   name: "Products",
  //   component: ProductPage,
  // },
  {
    path: "/promocoes",
    name: "Promoções",
    meta: {
      showNav: true,
    },
    component: PromotionsPage,
  },
  {
    path: "/slots",
    name: "Slots",
    meta: {
      showNav: true,
    },
    component: SlotPage,
  },
  {
    path: "/jogos",
    name: "Jogos",
    meta: {
      showNav: true,
    },
    component: GamesPage,
  },
  {
    path: "/baixar",
    name: "Baixar",
    meta: {
      showNav: true,
      hasImg: false,
    },
    component: DownloadPage,
  },
  {
    path: "/sobre",
    name: "Sobre",
    meta: {
      showNav: true,
      hasImg: false,
    },
    component: AboutPage,
  },
  {
    path: "/registrar",
    name: "Registrar",
    meta: {
      showNav: true,
    },
    component: RegisterPage,
  },
  {
    path: "/suporte",
    name: "Suporte",
    meta: {
      showNav: true,
    },
    component: SupportPage,
  },
  {
    path: "/login",
    name: "Login",
    meta: {
      showNav: true,
      hasImg: false,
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
    },
    component: NotFoundPage,
  },
];
routes.forEach((route) => {
  if (routeTextMap[route.path]) {
    route.meta = {
      ...route.meta, // Keep existing meta
      ...routeTextMap[route.path].meta, // Route matching meta text
    };
  }

  // 加入前綴  SEO用
  if (route.path === "/" || route.path.includes("pathMatch")) return;
  route.path = "/55c-" + route.path.substring(1);
});

// SPA 寫法
/* 
export const router = createRouter({
  history: createWebHistory(),
  routes,
});
 */
export function onRouterAfterEach(router) {
  addAlt("55c.com");
  // console.log("upd alt");
}
