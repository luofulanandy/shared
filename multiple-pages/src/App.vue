<script setup lang="ts">
const envMode = import.meta.env.VITE_ENV_MODE
</script>

<template>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
main {
  padding: 4em 10em;
}
</style>
