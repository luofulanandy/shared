import { ViteSSG } from "vite-ssg";
import App from "./App.vue";
import "./assets/index.css";
import { routes, onRouterAfterEach } from "./router";
import * as lucide from "lucide-vue-next";

// export const createApp = ViteSSG(
//   App,
//   { routes },
//   ({ app, router, initialState, isClient, head }) => {
//     // Register lucide icons
//     for (const [key, component] of Object.entries(lucide)) {
//       if (typeof component === "function" && key !== "default") {
//         app.component(key, component);
//       }
//     }

//     // Router afterEach hook
//     router.afterEach((to, from) => {
//       // Call existing onRouterAfterEach
//       onRouterAfterEach(router);
//     });
//   }
// );
// main.js
// ViteSSG integration: ViteSSG automatically provides the head instance as a parameter to the callback function. You don't need to manually create it with createHead().


export const createApp = ViteSSG(
  App,
  { routes, dirStyle: "nested" },
  ({ head }) => {
    head.push({
      htmlAttrs: { lang: "pt-BR" },
    });
  }
);
