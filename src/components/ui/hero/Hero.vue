<template>
  <div class="mx-auto mb-8">
    <img :src="img" alt="Hero Banner" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ img: string }>();
</script>
