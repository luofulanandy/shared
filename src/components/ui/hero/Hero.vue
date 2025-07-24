<template>
  <div class="mx-auto mb-8 h-[300px] overflow-hidden">
    <img :src="imgUrl" alt="Hero Banner" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ imgUrl: string }>();
</script>
