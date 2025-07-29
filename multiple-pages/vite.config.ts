import type { UserConfig } from "vite";
import Vue from "@vitejs/plugin-vue";
import Components from "unplugin-vue-components/vite";
import Markdown from "unplugin-vue-markdown/vite";
import Pages from "vite-plugin-pages";

const config: UserConfig = {
  plugins: [
    Vue({
      include: [/\.vue$/, /\.md$/],
    }),
    Pages({
      extensions: ["vue"],
    }),
    Markdown({
      headEnabled: true,
    }),
    Components({
      extensions: ["vue"],
      include: [/\.vue$/, /\.vue\?vue/],
    }),
  ],
  // ssgOptions: {
  //   script: 'async',
  //   formatting: 'prettify',
  // },
};

export default config;
