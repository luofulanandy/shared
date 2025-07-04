<template>
  <div class="group relative overflow-hidden rounded-xl bg-gradient-to-br from-casino-darkGray to-casino-black border border-casino-gold/20 hover:border-casino-gold/50 transition-all duration-300 hover:shadow-lg hover:shadow-casino-gold/20">
    <!-- Game Image -->
    <div class="relative aspect-[4/3] overflow-hidden">
      <img 
        :src="game.image" 
        :alt="game.title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      
      <!-- Overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-casino-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div class="absolute bottom-0 left-0 right-0 p-4">
          <Button class="w-full bg-gradient-to-r from-casino-gold to-casino-goldDark text-casino-black py-2 px-4 rounded-lg font-bold hover:from-casino-goldLight hover:to-casino-gold transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            Jogar Agora
          </Button>
        </div>
      </div>
      
      <!-- Casino chip decoration -->
      <div class="absolute top-2 right-2 w-8 h-8 bg-casino-gold rounded-full flex items-center justify-center text-casino-black font-bold text-xs animate-pulse">
        $
      </div>
    </div>
    
    <!-- Game Info -->
    <div class="p-4">
      <h3 class="text-white font-bold text-sm sm:text-base mb-2 group-hover:text-casino-gold transition-colors duration-300">
        {{ game.title }}
      </h3>
      
      <!-- Provider -->
      <div class="flex items-center justify-between mb-2">
        <span class="text-gray-400 text-xs">{{ game.provider }}</span>
        <div class="flex items-center space-x-1">
          <div class="w-2 h-2 bg-casino-green rounded-full"></div>
          <span class="text-casino-green text-xs font-medium">Online</span>
        </div>
      </div>
      
      <!-- Rating -->
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-1">
          <div class="flex">
            <svg v-for="i in 5" :key="i" class="w-3 h-3" :class="i <= game.rating ? 'text-casino-gold' : 'text-gray-600'" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          </div>
          <span class="text-gray-400 text-xs">{{ game.rating }}/5</span>
        </div>
        
        <!-- Jackpot indicator -->
        <div v-if="game.jackpot" class="flex items-center space-x-1">
          <div class="w-2 h-2 bg-casino-red rounded-full animate-pulse"></div>
          <span class="text-casino-red text-xs font-bold">JACKPOT</span>
        </div>
      </div>
    </div>
    
    <!-- Glow effect on hover -->
    <div class="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
      <div class="absolute inset-0 rounded-xl bg-gradient-to-r from-casino-gold/10 via-transparent to-casino-red/10"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";

interface Game {
  id: string;
  title: string;
  image: string;
  provider: string;
  rating: number;
  jackpot?: boolean;
}

defineProps<{
  game: Game;
}>();
</script> 