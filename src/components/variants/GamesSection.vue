<script setup>
import { gamesSection } from "../../../data.js";
import { Dice3, Gamepad2, Smartphone, Star } from "lucide-vue-next";
const iconMap = { Dice3, Gamepad2, Smartphone, Star };

defineProps({
  variant: { type: String, default: "grid" },
  desc: { type: String, default: "" },
});
</script>

<template>
  <section class="w-full max-w-5xl mx-auto my-16 px-4">
    <h2 class="text-2xl font-bold text-primary mb-4 text-center">
      {{ gamesSection.title }}
    </h2>
    <p
      v-if="variant === 'grid' && (desc || gamesSection.desc)"
      class="text-card-foreground text-center mb-8"
    >
      {{ desc || gamesSection.desc }}
    </p>
    <div
      v-if="variant === 'grid'"
      class="grid grid-cols-2 md:grid-cols-4 gap-6"
    >
      <div
        v-for="(cat, idx) in gamesSection.categories"
        :key="idx"
        class="bg-card rounded-lg shadow p-6 flex flex-col items-center"
      >
        <component
          :is="iconMap[cat.icon]"
          class="w-10 h-10 text-primary mb-3"
        />
        <span class="text-lg font-semibold text-card-foreground">
          {{ cat.title }}
        </span>
      </div>
    </div>
    <div v-else-if="variant === 'list'" class="flex flex-col gap-6">
      <div
        v-for="(cat, idx) in gamesSection.categories"
        :key="idx"
        class="bg-card rounded-lg shadow p-6 flex items-center gap-6"
      >
        <component :is="iconMap[cat.icon]" class="w-14 h-14 text-primary flex-shrink-0" />
        <div class="flex flex-col">
          <h2 class="text-lg font-semibold text-card-foreground">
            {{ cat.title }}
          </h2>
          <p class="text-card-foreground text-base">
            {{ cat.desc }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
