<template>
  <h2 v-if="title" class="text-3xl font-bold mb-8 text-center text-primary">
    {{ title }}
  </h2>
  <div class="mx-auto mb-8 aspect-[16/9] w-1/2 overflow-hidden rounded-lg">
    <img :src="imgUrl" alt="Hero Banner" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ imgUrl: string; title?: string }>();
</script>
