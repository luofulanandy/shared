import { createRouter, createWebHistory } from "vue-router";
// import NotFoundPage from '@/pages/NotFoundPage.vue'
import HomePage from "@/pages/HomePage.vue";
import PromotionsPage from "@/pages/PromotionsPage.vue";
import DownloadPage from "@/pages/DownloadPage.vue";
import AboutPage from "@/pages/AboutPage.vue";
import RegisterPage from "@/pages/RegisterPage.vue";
import SlotPage from "@/pages/SlotPage.vue";
import GamesPage from "@/pages/GamesPage.vue";
import SupportPage from "@/pages/SupportPage.vue";
import ServicesPage from "@/pages/ServicesPage.vue";
import { addAlt } from "@/utils/global";

// path用 ASCII 編碼  name用原文 顯示在Navbar用
const routes = [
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
    path: "/test",
    name: "Promoções",
    meta: { showNav: true },
    component: PromotionsPage,
  },
  {
    path: "/promotions",
    name: "Promotions",
    component: PromotionsPage,
  },
  {
    path: "/promocoes",
    name: "Promoções",
    meta: { showNav: true },
    component: PromotionsPage,
  },
  {
    path: "/slot",
    name: "Slot",
    meta: { showNav: true },
    component: SlotPage,
  },
  {
    path: "/games",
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
    path: "/suporte",
    name: "Suporte",
    meta: { showNav: true },
    component: SupportPage,
  },
  // services
  {
    path: "/servicos",
    name: "Serviços",
    meta: { showNav: true },
    component: ServicesPage,
  },
  // PROD TEST:
  // TODO component
  // Catch-all route for undefined paths 必須放最後
  // {
  //   path: "/:pathMatch(.*)*",
  //   name: "NotFound",
  //   meta: { showNav: false },
  //   component: HomePage,
  // },
];
// routes.forEach((route) => {
//   if (route.path === "/") return;
//   route.path = route.path + ".html";
// });
const router = createRouter({
  history: createWebHistory(),
  routes,
});
/*  PROD TEST: 
router.beforeEach((to, from, next) => {
  // If the path does not end with .html and is not the root, redirect to .html version
  // console.log(decodeURIComponent(to.path));
  // console.log(routes);
  
  // # Original
  // if (to.path !== "/" && !to.path.endsWith(".html")) {
  //   next({
  //     path: decodeURIComponent(to.path),
  //     query: to.query,
  //     hash: to.hash,
  //   });
  // } else {
  //   next();
  // }
  // # 對照組
  next();
});
router.afterEach((to, from) => {
  addAlt("J1.com");
  // console.log("upd alt");
});
 */

export default router;
