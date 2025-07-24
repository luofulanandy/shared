<template>
  <div class="mx-auto mb-8 sm:h-[400px] overflow-hidden">
    <img :src="imgUrl" alt="Hero Banner" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ imgUrl: string }>();
</script>
