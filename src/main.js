import { ViteSSG } from "vite-ssg";
import App from "./App.vue";
import "./assets/index.css";
import { routes, onRouterAfterEach } from "./router";
import * as lucide from "lucide-vue-next";

// export const createApp = ViteSSG(App, {
//   base: import.meta.env.BASE_URL,
//   routes: routes,
//   async transformState({ initialState, app, router }) {
//     // Register lucide icons with proper type checking
//     // if (typeof window !== "undefined") {
//     //   for (const [key, component] of Object.entries(lucide)) {
//     //     if (typeof component === "function" && key !== "default") {
//     //       // Register components in the app context
//     //     }
//     //   }
//     // }
//     router.afterEach((to, from) => {
//       console.log(to);
//       alert(to.path);
//     });
//   },
// });

export const createApp = ViteSSG(
  App,
  { routes },
  ({ app, router, initialState }) => {
    for (const [key, component] of Object.entries(lucide)) {
      if (typeof component === "function" && key !== "default") {
        // Register components in the app context
        app.component(key, component);
      }
    }

    router.afterEach((to, from) => {
      onRouterAfterEach(router);
    });

    // You can access the router instance here
    // router.beforeEach and router.afterEach go here
  }
);
