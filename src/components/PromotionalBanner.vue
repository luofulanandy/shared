<template>
    <div class="relative overflow-hidden rounded-xl bg-gradient-to-r from-casino-gold via-casino-goldDark to-casino-red p-6 shadow-2xl">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-10">
      <div class="absolute inset-0" style="background-image: radial-gradient(circle at 25% 25%, #000 1px, transparent 1px); background-size: 20px 20px;"></div>
    </div>
    
    <!-- Content -->
    <div class="relative z-10 flex flex-col lg:flex-row items-center justify-between">
      <!-- Left Content -->
      <div class="text-center lg:text-left mb-6 lg:mb-0 lg:mr-8">
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-casino-black mb-2">
          {{ title }}
        </h2>
        <p class="text-casino-black/80 text-sm sm:text-base mb-4 max-w-md">
          {{ description }}
        </p>
        <div class="flex flex-col sm:flex-row gap-3">
          <Button class="bg-casino-black text-casino-gold px-6 py-3 rounded-lg font-bold hover:bg-casino-darkGray transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
            {{ primaryButtonText }}
          </Button>
          <Button class="border-2 border-casino-black text-casino-black px-6 py-3 rounded-lg font-bold hover:bg-casino-black hover:text-casino-gold transition-all duration-300">
            {{ secondaryButtonText }}
          </Button>
        </div>
      </div>
      
      <!-- Right Content - Prize Display Only -->
      <div class="flex items-center space-x-4">
        <div class="text-center">
          <div class="text-3xl sm:text-4xl font-bold text-casino-black mb-1">
            {{ prize }}
          </div>
          <div class="text-sm text-casino-black/70 font-medium">
            {{ prizeSubtext }}
          </div>
        </div>
      </div>
    </div>
    
    <!-- Floating Elements -->
  </div>
</template>

<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";

interface Props {
  title?: string;
  description?: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  prize?: string;
  prizeSubtext?: string;
}

withDefaults(defineProps<Props>(), {
  title: "Bônus de Boas-vindas",
  description: "Ganhe até 100% de bônus no seu primeiro depósito! Aproveite esta oferta exclusiva.",
  primaryButtonText: "Aproveitar Agora",
  secondaryButtonText: "Ver Termos",
  prize: "100%",
  prizeSubtext: "Bônus Máximo"
});
</script> 