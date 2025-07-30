<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useHead } from "@vueuse/head";
import Navbar from "./components/Navbar.vue";
import Footer from "./components/Footer.vue";

const route = useRoute();

// Set canonical URL based on current route
const canonicalUrl = computed(() => {
  return "https://3sscom-3ss.com" + route.fullPath;
});

useHead({
  htmlAttrs: {
    lang: "pt-BR",
  },
  link: [
    {
      rel: "canonical",
      href: canonicalUrl,
    },
  ],
});
</script>

<template>
  <Navbar />
  <main class="py-[80px] mx-[20px] sm:mx-[230px]">
    <router-view />
  </main>
  <Footer />
</template>
