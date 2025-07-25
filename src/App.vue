<script setup lang="ts">
import Navbar from "./components/Navbar.vue";
import Footer from "./components/Footer.vue";
</script>

<template>
  <Navbar />
  <main class="py-6  mx-[20px] sm:mx-[230px]">
    <router-view />
  </main>
  <Footer />
</template>
