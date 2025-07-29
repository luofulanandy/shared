<template>
  <div class="mb-8">
    <h2 class="text-3xl font-bold mb-4 text-center text-primary">{{ h2Section.title }}</h2>
    <p class="text-lg text-center text-white" v-html="h2Section.desc"></p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  h2Section: {
    title: string
    desc: string
  }
}>()
</script>