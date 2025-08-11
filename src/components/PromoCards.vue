<template>
  <div class="flex justify-center">
    <Card
      v-for="(promo, idx) in cards"
      :key="idx"
      class="flex flex-col md:flex-row items-center text-white p-6 my-8"
    >
      <!-- Emoji Section -->
      <CardHeader
        class="flex-shrink-0 p-0 md:mr-8 text-7xl flex items-center justify-center mb-4"
      >
        <span>{{ promo.emoji }}</span>
      </CardHeader>
      <!-- Text Section -->
      <CardContent class="flex-1">
        <CardTitle class="text-primary text-2xl md:text-3xl mb-2">
          {{ promo.title }}
        </CardTitle>
        <p class="my-4">
          {{ promo.desc }}
        </p>
        <button
          v-if="promo.button"
          class="bg-primary text-white font-bold py-2 px-6 rounded transition"
        >
          {{ promo.button }}
        </button>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import Card from '@/components/ui/card/Card.vue';
import CardHeader from '@/components/ui/card/CardHeader.vue';
import CardContent from '@/components/ui/card/CardContent.vue';
import CardTitle from '@/components/ui/card/CardTitle.vue';

type PromoCard = { emoji: string; title: string; desc: string; button?: string };

defineProps<{ cards: Array<PromoCard> }>();
</script> 