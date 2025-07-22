<script setup>
import { carnavalExperience } from '../../../data.js';
import { PartyPopper, Music, Users, Confetti, Ticket } from 'lucide-vue-next';

const iconMap = { PartyPopper, Music, Users, Confetti, Ticket };
</script>

<template>
  <section class="w-full max-w-2xl mx-auto my-16 px-4">
    <div class="bg-card rounded-2xl shadow-lg p-10 md:p-16 text-center relative overflow-hidden">
      <div class="absolute inset-0 rounded-2xl pointer-events-none" style="background: linear-gradient(135deg, var(--primary)10%, transparent 80%);"></div>
      <h2 class="relative z-10 text-3xl md:text-4xl font-extrabold text-primary mb-6 tracking-tight drop-shadow">
        {{ carnavalExperience.title }}
      </h2>
      <p class="relative z-10 text-card-foreground text-lg md:text-xl leading-relaxed mb-8">
        {{ carnavalExperience.desc }}
      </p>
      <div class="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div v-for="(item, idx) in carnavalExperience.highlights" :key="idx" class="bg-muted rounded-lg shadow p-6 flex flex-col items-center text-center">
          <component :is="iconMap[item.icon]" class="w-10 h-10 text-primary mb-3" />
          <h3 class="text-lg font-bold text-primary mb-2">{{ item.title }}</h3>
          <p class="text-muted-foreground text-base">{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template> 