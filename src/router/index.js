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
import { getMetaByPath, getMetaByName } from "../config/meta.js";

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
  if (route.path === "/" || route.path.includes("pathMatch")) return;
  // for SEO
  route.path = "/3ss-" + route.path.substring(1);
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
  const { to } = router;
  addAlt("3ss.com");
  // console.log("upd alt");

  // Update meta tags dynamically
  // TODO 1
  // updateMetaTags(to);

  // TODO 2 merge
  // HEAD tag
  // const baseUrl = "https://3sscom-3ss.com";
  // const canonicalLink = document.querySelector("link[rel='canonical']");

  // const fullUrl = baseUrl + to.fullPath;

  // if (canonicalLink) {
  //   canonicalLink.setAttribute("href", fullUrl);
  // } else {
  //   const newLink = document.createElement("link");
  //   newLink.setAttribute("rel", "canonical");
  //   newLink.setAttribute("href", fullUrl);
  //   document.head.appendChild(newLink);
  // }
}
// Function to update meta tags
const updateMetaTags = (route) => {
  let meta;

  // Try to get meta by path first, then by name
  if (route.path === "/") {
    meta = getMetaByName("Página Inicial");
  } else {
    meta = getMetaByPath(route.path) || getMetaByName(route.name);
  }
  if (meta) {
    console.log(meta);
    console.log(window.document);
    // Update document title
    window.document.title = meta.title;

    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = meta.description;

    /* 
    // Update Open Graph title
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.content = meta.title;
    
    // Update Open Graph description
    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement('meta');
      ogDescription.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescription);
    }
    ogDescription.content = meta.description;
    
    // Update Twitter Card title
    let twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (!twitterTitle) {
      twitterTitle = document.createElement('meta');
      twitterTitle.name = 'twitter:title';
      document.head.appendChild(twitterTitle);
    }
    twitterTitle.content = meta.title;
    
    // Update Twitter Card description
    let twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (!twitterDescription) {
      twitterDescription = document.createElement('meta');
      twitterDescription.name = 'twitter:description';
      document.head.appendChild(twitterDescription);
    }
    twitterDescription.content = meta.description;
     */
  }
};
