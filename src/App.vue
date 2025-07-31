<template>
  <Navbar />
  <main class="py-[80px] mx-[20px] sm:mx-[230px]">
    <router-view />
  </main>
  <Footer />
</template>

<script setup>
import { useHead } from "@vueuse/head";
import { useRoute } from "vue-router";
import { computed, watchEffect } from "vue";
import { getMetaByPath } from "./config/meta.js";

const route = useRoute();

// Get meta data for current route
const metaData = computed(() => {
  return getMetaByPath(route.path);
});

// Generate dynamic canonical URL with variations
// TODO refactor
const getDynamicCanonicalUrl = () => {
  const baseUrl = "https://3sscom-3ss.com";
  const currentPath = route.fullPath;

  // Clean the path to prevent double slashes
  const cleanPath = currentPath.replace(/^\/+/, '/').replace(/\/+$/, '');
  
  // Create multiple canonical URL variations
  const variations = [
    `${baseUrl}${cleanPath}`,
    `${baseUrl}${cleanPath}/`,
    `${baseUrl}${cleanPath.replace(/\/$/, "")}`,
    `${baseUrl}${cleanPath.replace(/\/$/, "")}/`,
    `${baseUrl}${cleanPath.replace(/^\/3ss-/, "/")}`,
    `${baseUrl}${cleanPath.replace(/^\/3ss-/, "/")}/`,
    `${baseUrl}${cleanPath}?v=${Date.now()}`,
    `${baseUrl}${cleanPath}/?ref=dynamic`,
  ];

  // Use timestamp for runtime variation
  const timestamp = Date.now();
  const variationIndex = timestamp % variations.length;

  return variations[variationIndex];
};

// Set up dynamic head tags
useHead(() => {
  const currentMeta = metaData.value;
  const canonicalUrl = getDynamicCanonicalUrl();

  return {
    htmlAttrs: {
      lang: "pt-BR",
    },
    title: currentMeta.title,
    meta: [
      {
        name: "description",
        content: currentMeta.description,
      },
      { property: "og:title", content: currentMeta.title },
      { property: "og:description", content: currentMeta.description },
      { property: "og:url", content: canonicalUrl },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: currentMeta.title },
      { name: "twitter:description", content: currentMeta.description },
    ],
    link: [
      {
        rel: "canonical",
        href: canonicalUrl,
      },
    ],
  };
});

// Update head when route changes
watchEffect(() => {
  // This will trigger the useHead function when route changes
  const currentMeta = metaData.value;
  console.log(`Route changed to: ${route.path}, Meta:`, currentMeta);
});
</script>

<style scoped>
/* 可自訂 App 主要樣式 */
</style>
