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
    meta: { showNav: true },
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
    meta: { showNav: true },
    component: PromotionsPage,
  },
  {
    path: "/slots",
    name: "Slots",
    meta: { showNav: true },
    component: SlotPage,
  },
  {
    path: "/jogos",
    name: "Jogos",
    meta: { showNav: true },
    component: GamesPage,
  },
  // 不圖片卡片頁面
  {
    path: "/baixar",
    name: "Baixar",
    meta: { showNav: true },
    component: DownloadPage,
  },
  {
    path: "/sobre",
    name: "Sobre",
    meta: { showNav: true },
    component: AboutPage,
  },
  {
    path: "/registrar",
    name: "Registrar",
    meta: { showNav: true },
    component: RegisterPage,
  },
  {
    path: "/login",
    name: "Login",
    meta: { showNav: false },
    component: LoginPage,
  },
  {
    path: "/suporte",
    name: "Suporte",
    meta: { showNav: true },
    component: SupportPage,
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
    meta: { showNav: false },
    component: NotFoundPage,
  },
];
routes.forEach((route) => {
  if (route.path === "/") return;
  // for SEO
  route.path = "/3ss-" + route.path.substring(1);
});
const router = createRouter({
  history: createWebHistory(),
  routes,
});
// router.beforeEach((to, from, next) => {
// If the path does not end with .html and is not the root, redirect to .html version
//   // # Original
//   if (to.path !== "/" && !to.path.endsWith(".html")) {
//     next({
//       path: decodeURIComponent(to.path),
//       query: to.query,
//       hash: to.hash,
//     });
//   } else {
//     next();
//   }
// });
// In main.js or wherever your router is set up
router.afterEach((to, from) => {
  addAlt("3ss.com");
  // console.log("upd alt");

  // HEAD tag
  const baseUrl = "https://3sscom-3ss.com";
  const canonicalLink = document.querySelector("link[rel='canonical']");

  const fullUrl = baseUrl + to.fullPath;

  if (canonicalLink) {
    canonicalLink.setAttribute("href", fullUrl);
  } else {
    const newLink = document.createElement("link");
    newLink.setAttribute("rel", "canonical");
    newLink.setAttribute("href", fullUrl);
    document.head.appendChild(newLink);
  }
});

export default router;
