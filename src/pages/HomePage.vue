<script setup lang="ts">
import Hero from "../components/Hero.vue";
import GameCategory from "../components/GameCategory.vue";
import GameList from "../components/GameList.vue";
import JackpotShowcase from "../components/JackpotShowcase.vue";
import PromotionalBanner from "../components/PromotionalBanner.vue";
import Footer from "../components/Footer.vue";
import imgs from "../assets/cartoon";
import { ref } from "vue";

const defaultTitles = [
  "Roleta Relâmpago",
  "Mega 777",
  "Caça-Níquel do Dragão",
  "Bacará VIP",
  "Slots",
  "Mesa",
  "Live Casino",
  "Jackpots",
  "Promoções",
];

let games = ref([]);
games.value.push(
  defaultTitles.map((i) => ({
    title: defaultTitles[i],
    imgUrl: imgs["img" + (i + 1)],
  }))
);
setTimeout(() => {
  console.log(games.value);
}, 1000);
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-casino-black via-casino-darkGray to-casino-black"
  >
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-5">
      <div
        class="absolute inset-0"
        style="
          background-image: radial-gradient(
              circle at 25% 25%,
              #ffd700 1px,
              transparent 1px
            ),
            radial-gradient(circle at 75% 75%, #dc143c 1px, transparent 1px);
          background-size: 50px 50px;
        "
      ></div>
    </div>

    <div class="relative z-10">
      <Hero />

      <!-- Jackpot Section with enhanced styling -->
      <div class="px-4 py-6 sm:px-6 lg:px-8 flex justify-center items-center">
        <JackpotShowcase :amount="1000000" />
      </div>

      <!-- Promotional Banner -->
      <div class="px-4 py-8 sm:px-6 lg:px-8">
        <PromotionalBanner
          title="Bônus de Boas-vindas"
          description="Ganhe até 100% de bônus no seu primeiro depósito! Aproveite esta oferta exclusiva do j1Casino."
          primaryButtonText="Aproveitar Agora"
          secondaryButtonText="Ver Termos"
          prize="100%"
          prizeSubtext="Bônus Máximo"
        />
      </div>

      <!-- Game Categories with better spacing -->
      <!-- <div class="px-4 py-8 sm:px-6 lg:px-8">
        <GameCategory />
      </div> -->

      <!-- Game Lists with responsive grid -->
      <div class="px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        <GameList :title="'Populares'" :games="games.slice(0, 4)" />
        <GameList :title="'Caça-Níqueis'" :games="games.slice(4, 8)" />
      </div>

      <Footer />
    </div>
  </div>
</template>
