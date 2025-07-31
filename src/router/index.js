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
      ...routeTextMap["/"].meta,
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
      ...routeTextMap["/promocoes"].meta,
    },
    component: PromotionsPage,
  },
  {
    path: "/slots",
    name: "Slots",
    meta: {
      showNav: true,
      ...routeTextMap["/slots"].meta,
    },
    component: SlotPage,
  },
  {
    path: "/jogos",
    name: "Jogos",
    meta: {
      showNav: true,
      ...routeTextMap["/jogos"].meta,
    },
    component: GamesPage,
  },
  // 不圖片卡片頁面
  {
    path: "/baixar",
    name: "Baixar",
    meta: {
      showNav: true,
      ...routeTextMap["/baixar"].meta,
    },
    component: DownloadPage,
  },
  {
    path: "/sobre",
    name: "Sobre",
    meta: {
      showNav: true,
      ...routeTextMap["/sobre"].meta,
    },
    component: AboutPage,
  },
  {
    path: "/registrar",
    name: "Registrar",
    meta: {
      showNav: true,
      ...routeTextMap["/registrar"].meta,
    },
    component: RegisterPage,
  },
  {
    path: "/suporte",
    name: "Suporte",
    meta: {
      showNav: true,
      ...routeTextMap["/suporte"].meta,
    },
    component: SupportPage,
  },
  {
    path: "/login",
    name: "Login",
    meta: {
      showNav: true,
      ...routeTextMap["/login"].meta,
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
      description: "",
    },
    component: NotFoundPage,
  },
];
routes.forEach((route) => {
  if (route.path === "/" || route.path.includes("pathMatch")) return;
  // for SEO
  route.path = "/36t-" + route.path.substring(1);
  // TODO
  // route.meta = {
  //   ...routeTextMap[route.path].meta,
  // };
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
