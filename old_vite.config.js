import path from "path";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { createHead } from "@vueuse/head";
import Components from "unplugin-vue-components/vite";

import tailwind from "tailwindcss";
import autoprefixer from "autoprefixer";
// 
export default defineConfig({
  css: {
    postcss: {
      plugins: [tailwind(), autoprefixer()],
    },
  },
  plugins: [
    createHead(),
    vue({
      include: [/\.vue$/],
    }),

    Components({
      extensions: ["vue"],
      include: [/\.vue$/, /\.vue\?vue/],
    }),
  ],
  ssgOptions: {
    dirStyle: "nested",
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
