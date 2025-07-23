<template>
  <div></div>
</template>

<script setup>
import { reactive } from "vue";
// data is file-scoped for differentiation
const list = reactive([
  {
    name: "",
  },
]);
</script>

<style scoped></style>
