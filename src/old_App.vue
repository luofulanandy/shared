<script setup lang="ts">
import { computed, watchEffect } from "vue";
import { useRoute } from "vue-router";
import { useHead } from "@vueuse/head";
import Navbar from "./components/Navbar.vue";
import Footer from "./components/Footer.vue";
import { getMetaByPath } from "./config/meta.js";

const route = useRoute();

// Set canonical URL based on current route
const canonicalUrl = computed(() => {
  return "https://3sscom-3ss.com" + route.fullPath;
});
// Get matching meta data for current route
const metaData = computed(() => {
  const result = getMetaByPath(route.path);
  return result;
});1221


// Use watchEffect to ensure head is updated when route changes
watchEffect(() => {
  const currentMeta = metaData.value;
  const currentCanonical = canonicalUrl.value;
  
  useHead({
    htmlAttrs: {
      lang: "pt-BR",
    },
    link: [
      {
        rel: "canonical",
        href: currentCanonical,
      },
    ],
    title: currentMeta.title,
    meta: [
      {
        name: "description",
        content: currentMeta.description,
      },
    ],
  });
});
</script>

<template>
  <Navbar />
  <main class="py-[80px] mx-[20px] sm:mx-[230px]">
    <router-view />
  </main>
  <Footer />
</template>
