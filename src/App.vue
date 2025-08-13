<template>
  <Navbar />
  <main class="py-[80px] mx-[20px] sm:mx-[100px]">
    <router-view />
  </main>
  <Footer />
</template>

<script setup>
import { useHead } from "@vueuse/head";
import { useRoute } from "vue-router";
import { computed } from "vue";
import Navbar from "./components/Navbar.vue";

const route = useRoute();

// Get meta data for current route
const metaData = computed(() => {
  return route.meta || { title: "", description: "" };
});

// Generate dynamic canonical URL with variations
// TODO refactor
const getDynamicCanonicalUrl = () => {
  const baseUrl = "https://www.5500betcom-5500bet.com";
  const currentPath = route.fullPath;

  // Clean the path to prevent double slashes
  const cleanPath = currentPath.replace(/^\/+/, "/").replace(/\/+$/, "");

  // Create multiple canonical URL variations
  const variations = [`${baseUrl}${cleanPath}`];
  return variations[0];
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
</script>
