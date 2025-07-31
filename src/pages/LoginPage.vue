<template>
  <PromoSection :text="heroText" :textOnly="true" />
  <H2Section :h2Section="h2Section[2]" />
</template>

<script setup>
import PromoSection from "@/components/PromoSection.vue";
import H2Section from "@/components/H2Section.vue";
import { h2Section } from "@/data";
import { useRouteBasedText } from "@/composables/useRouteBasedText.js";

// Use route-based text
const heroText = useRouteBasedText().h1;
</script>
