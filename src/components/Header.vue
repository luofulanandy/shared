<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { useRouter, useRoute } from 'vue-router';
const router = useRouter();
const route = useRoute();
function navigate() {
  router.push(route.fullPath);
}
</script>

<template>
  <header
    class="w-full bg-gradient-to-r from-casino-black via-casino-darkGray to-casino-black mx-auto sticky z-40 flex justify-between items-center px-4 py-3 shadow-lg border-b border-casino-gold/20"
  >
    <!-- Left: Logo -->
    <a
      href="/"
      class="flex items-center text-casino-gold font-bold text-lg sm:text-xl lg:text-2xl hover:animate-glow transition-all duration-300"
    >
      <img src="../assets/j1-logo.svg" alt="j1Game Portal" class="h-8 w-auto sm:h-10 lg:h-12 mr-2" />
    </a>

    <!-- Center: Navigation (Desktop) -->
    <nav class="hidden md:flex items-center space-x-6">
      <a href="#" class="text-black hover:text-casino-gold transition-colors duration-200 font-medium">Início</a>
      <a href="#" class="text-black hover:text-casino-gold transition-colors duration-200 font-medium">Jogos</a>
      <a href="#" class="text-black hover:text-casino-gold transition-colors duration-200 font-medium">Promoções</a>
      <a href="#" class="text-black hover:text-casino-gold transition-colors duration-200 font-medium">Suporte</a>
    </nav>

    <!-- Right: Buttons -->
    <div class="flex gap-2 items-center">
      <Button 
        variant="outline" 
        class="text-xs sm:text-sm font-medium border-casino-gold text-casino-gold hover:bg-casino-gold hover:text-casino-black transition-all duration-300" 
        @click="navigate"
      >
        Entrar
      </Button>
      <Button 
        variant="default" 
        class="text-xs sm:text-sm font-medium bg-gradient-to-r from-casino-gold to-casino-goldDark text-casino-black hover:from-casino-goldLight hover:to-casino-gold transition-all duration-300 shadow-lg hover:shadow-xl" 
        @click="navigate"
      >
        Registrar
      </Button>
    </div>
  </header>
</template>

<style scoped>
.shadow-light {
  box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.085);
}
.shadow-dark {
  box-shadow: inset 0 0 5px rgba(255, 255, 255, 0.141);
}
</style>
