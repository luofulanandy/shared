<script setup>
defineProps({
  cards: { type: Array, required: true },
});
</script>

<template>
  <div
    class="flex flex-col gap-6 my-8 md:grid md:grid-cols-3 md:grid-rows-2 md:gap-6 md:justify-center"
  >
    <div
      v-for="(card, idx) in cards"
      :key="idx"
      class="mx-auto text-center mb-4 md:mb-0 w-full p-2 md:p-4"
    >
      <div
        class="bonus-card bg-card rounded-xl p-6 shadow-lg h-full flex flex-col justify-start"
      >
        <h3 class="text-2xl font-bold mb-2 text-primary">
          {{ card.emoji }} {{ card.title }}
        </h3>
        <p class="text-card-foreground">{{ card.desc }}</p>
      </div>
    </div>
  </div>
</template>
