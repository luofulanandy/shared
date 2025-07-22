<script setup lang="ts">
import { Crown, Star, Gem } from 'lucide-vue-next';
import { vipSection } from '../../../data.js';

const iconMap = { Crown, Star, Gem };
</script>

<template>
  <section class="py-12 px-4">
    <div class="max-w-5xl mx-auto text-center">
      <h2 class="text-3xl font-bold text-primary mb-2">{{ vipSection.title }}</h2>
      <p class="text-lg mb-8">{{ vipSection.subtitle }}</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="(card, idx) in vipSection.cards"
          :key="idx"
          class="bg-white rounded-lg shadow p-6 flex flex-col items-center"
        >
          <component :is="iconMap[card.icon]" class="w-10 h-10 text-primary mb-3" />
          <h3 class="text-xl font-semibold text-black mb-2">{{ card.title }}</h3>
          <p class="text-gray-700 text-center">{{ card.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template> 