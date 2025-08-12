import { ViteSSG } from "vite-ssg";
import App from "./App.vue";
import "./assets/index.css";
import { routes } from "./router";
import * as lucide from "lucide-vue-next";

export const createApp = ViteSSG(
  App,
  { routes },
  ({ app, router, initialState, isClient, head }) => {
    // Register lucide icons (only import component function, unused icons are completely removed)
    for (const [key, component] of Object.entries(lucide)) {
      if (typeof component === "function" && key !== "default") {
        app.component(key, component);
      }
    }

    // Router afterEach hook
    // router.afterEach((to, from) => {
    //   // Call existing onRouterAfterEach
    //   onRouterAfterEach(router);
    // });
  }
);
