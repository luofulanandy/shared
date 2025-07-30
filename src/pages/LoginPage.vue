<template>
  <PromoSection :text="heroData[8]" :textOnly="true" />
  <H2Section :h2Section="h2Section[2]" />
</template>

<script setup>
import PromoSection from "@/components/PromoSection.vue";
import H2Section from "@/components/H2Section.vue";
import { heroData, h2Section } from "@/data";
</script>
