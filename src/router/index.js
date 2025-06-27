import ProductPage from "@/pages/ProductPage.vue";
import { createRouter, createWebHistory } from "vue-router";
// import NotFoundPage from '@/pages/NotFoundPage.vue'
import HomePage from "@/pages/HomePage.vue";
import PromotionsPage from "@/pages/PromotionsPage.vue";
import DownloadPage from "../pages/DownloadPage.vue";
import AboutUsPage from "../pages/AboutUsPage.vue";
const routes = [
  {
    path: "/",
    name: "Home",
    component: HomePage,
  },
  {
    path: "/products",
    name: "Products",
    component: ProductPage,
  },
  {
    path: "/promotions",
    name: "Promotions",
    component: PromotionsPage,
  },
  {
    path: "/download",
    name: "Download",
    component: DownloadPage,
  },
  {
    path: "/about",
    name: "AboutUs",
    component: AboutUsPage,
  },
  // Catch-all route for undefined paths 必須放最後
  // {
  //   path: '/:pathMatch(.*)*',
  //   name: 'NotFound',
  //   component: NotFoundPage,
  // },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
