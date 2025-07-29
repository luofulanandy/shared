<script setup lang="ts">
import { useHead } from "@unhead/vue";

useHead({
  title: "Hello",
  meta: [
    {
      name: "description",
      content: "Website description",
    },
  ],
  style: [
    {
      textContent: "body {color: #567839}",
    },
  ],
});

if (import.meta.env.SSR) {
  (async function serverPrefetch() {
    // eslint-disable-next-line no-console
    console.log("prefetch");
  })();
}
</script>

<template>
  <p>Hello I am B</p>
  <img src="../../../assets/test.jpg" alt="" />
</template>
