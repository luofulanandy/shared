import { ViteSSG } from "vite-ssg";
import App from "./App.vue";
import "./assets/index.css";
import { routes, onRouterAfterEach } from "./router";
import * as lucide from "lucide-vue-next";
import { createHead } from '@vueuse/head';

export const createApp = ViteSSG(
  App,
  { routes },
  ({ app, router, initialState, isClient }) => {
    // Register lucide icons
    for (const [key, component] of Object.entries(lucide)) {
      if (typeof component === "function" && key !== "default") {
        app.component(key, component);
      }
    }

    // Create and use head
    const head = createHead();
    app.use(head);

    // Router afterEach hook
    router.afterEach((to, from) => {
      // Call existing onRouterAfterEach
      onRouterAfterEach(router);
    });
  }
);
