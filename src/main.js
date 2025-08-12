import { ViteSSG } from "vite-ssg";
import App from "./App.vue";
import "./assets/index.css";
import "@fortawesome/fontawesome-free/css/all.css";
import { routes } from "./router";

export const createApp = ViteSSG(
  App,
  { routes },
  ({ app, router, initialState, head }) => {
    // Register lucide icons (only import component function, unused icons are completely removed)
    // TODO remove
    // for (const [key, component] of Object.entries(lucide)) {
    //   if (typeof component === "function" && key !== "default") {
    //     app.component(key, component);
    //   }
    // }
    // Router afterEach hook
    // router.afterEach((to, from) => {
    //   // Call existing onRouterAfterEach
    //   onRouterAfterEach(router);
    // });
  }
);
