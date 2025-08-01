import path from "path";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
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
  // build: {
  //   rollupOptions: {
  //     output: {
  //       assetFileNames: (assetInfo) => {
  //         if (!assetInfo.name) return "assets/[name].[ext]";
  //         const info = assetInfo.name.split(".");
  //         const ext = info[info.length - 1];
  //         if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(ext)) {
  //           return `assets/img/[name].[ext]`;
  //         }
  //         return `assets/[name].[ext]`;
  //       },
  //     },
  //   },
  // },
});
