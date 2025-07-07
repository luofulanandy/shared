<script setup lang="ts">
import Navbar from "./components/Navbar.vue";
import Footer from "./components/Footer.vue";
</script>

<template>
  <Navbar />
  <main class="">
    <router-view />
  </main>
  <!-- <Footer /> -->
</template>
