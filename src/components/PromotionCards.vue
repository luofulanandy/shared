<script setup>
import { promotionCards } from '../../data.js';
</script>

<template>
  <div class="flex flex-col md:flex-row justify-center gap-6 my-8">
    <div v-for="(card, idx) in promotionCards" :key="idx" class="flex-1 max-w-xs mx-auto text-center mb-4 md:mb-0">
      <div class="bonus-card bg-card rounded-xl p-6 shadow-lg h-40 flex flex-col justify-center">
        <h3 class="text-2xl font-bold mb-2 text-primary">{{ card.emoji }} {{ card.title }}</h3>
        <p class="text-card-foreground">{{ card.desc }}</p>
      </div>
    </div>
  </div>
</template> 