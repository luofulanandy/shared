<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup>
import { useHead } from "@vueuse/head";
import { useRoute, onBeforeRouteUpdate } from "vue-router";
import { watchEffect } from "vue";

const route = useRoute();

useHead(() => {
  const meta = {
    title: Math.random() + "P5 Cassino",
    desc: Math.random() + "Cassino online com slots e esportes – P5.com",
    canonical: Math.random() + "https://www.p5com-p5.com",
  };

  return {
    title: meta.title || "P5 Cassino",
    meta: [
      {
        name: "description",
        content: meta.desc || "Cassino online com slots e esportes – P5.com",
      },
      { property: "og:title", content: meta.title || "P5 Cassino" },
      { property: "og:description", content: meta.desc || "" },
      {
        property: "og:url",
        content: `https://www.p5com-p5.com${meta.canonical || route.path}`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: meta.title || "P5 Cassino" },
      { name: "twitter:description", content: meta.desc || "" },
    ],
    link: [
      {
        rel: "canonical",
        href: `https://www.p5com-p5.com${meta.canonical || route.path}`,
      },
    ],
  };
});
</script>

<style scoped>
/* 可自訂 App 主要樣式 */
</style>
