import { createRouter, createWebHistory } from "vue-router";
// import NotFoundPage from '@/pages/NotFoundPage.vue'
import HomePage from "@/pages/HomePage.vue";
import PromotionsPage from "@/pages/PromotionsPage.vue";
import DownloadPage from "@/pages/DownloadPage.vue";
import AboutPage from "@/pages/AboutPage.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    showNav: false,
    component: HomePage,
  },
  // {
  //   path: "/products",
  //   name: "Products",
  //   component: ProductPage,
  // },
  {
    path: "/promocoes",
    name: "Promotions",
    component: PromotionsPage,
  },
  {
    path: "/baixar",
    name: "Download",
    component: DownloadPage,
  },
  {
    path: "/sobre",
    name: "About",
    component: AboutPage,
  },
  // Catch-all route for undefined paths 必須放最後
  // {
  //   path: '/:pathMatch(.*)*',
  //   name: 'NotFound',
  //   component: NotFoundPage,
  // },
];
routes.forEach((route) => {
  if (route.path === "/") return;
  route.path = route.path + ".html";
});
const router = createRouter({
  history: createWebHistory(),
  routes,
});
router.beforeEach((to, from, next) => {
  // If the path does not end with .html and is not the root, redirect to .html version
  if (to.path !== "/" && !to.path.endsWith(".html")) {
    console.log(decodeURIComponent(to.path) + ".html");
    console.log(routes);
    next({
      path: decodeURIComponent(to.path) + ".html",
      query: to.query,
      hash: to.hash,
    });
  } else {
    next();
  }
});

export default router;
