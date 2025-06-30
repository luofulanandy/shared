<script setup lang="ts">
import Hero from "@/components/Hero.vue";
import GameCard from "@/components/GameCard.vue";
import GameList from "@/components/GameList.vue";
import PromotionalBanner from "@/components/PromotionalBanner.vue";
import Footer from "@/components/Footer.vue";
import imgs from "@/assets/img";
import { ref } from "vue";

// Featured games for the highlight section
const featuredGames = [
  { id: "Roleta Relâmpago", title: "Roleta Relâmpago", img: imgs[0], image: imgs[0], provider: "j1", rating: 5 },
  { id: "Mega 777", title: "Mega 777", img: imgs[1], image: imgs[1], provider: "j1", rating: 4 },
  { id: "Caça-Níquel do Dragão", title: "Caça-Níquel do Dragão", img: imgs[2], image: imgs[2], provider: "j1", rating: 4 },
  { id: "Bacará VIP", title: "Bacará VIP", img: imgs[3], image: imgs[3], provider: "j1", rating: 5 },
];

// Service features for the three-column section
const serviceFeatures = [
  {
    icon: "GiftIcon",
    title: "Bônus Diários",
    desc: "Ganhe recompensas todos os dias ao jogar!",
  },
  {
    icon: "LockClosedIcon",
    title: "Segurança Garantida",
    desc: "Proteção total para seus dados e transações.",
  },
  {
    icon: "BoltIcon",
    title: "Pagamentos Rápidos",
    desc: "Saques e depósitos instantâneos.",
  },
];

// Promo cards for the horizontal scrollable promo section
const promoCards = [
  {
    img: imgs[4],
    title: "Bônus de Boas-vindas",
    desc: "Ganhe até 100% de bônus no seu primeiro depósito!",
  },
  {
    img: imgs[5],
    title: "Cashback Semanal",
    desc: "Receba até 20% de cashback toda semana!",
  },
  {
    img: imgs[6],
    title: "Torneio de Slots",
    desc: "Participe e concorra a prêmios incríveis!",
  },
  {
    img: imgs[7],
    title: "VIP Club",
    desc: "Benefícios exclusivos para membros VIP.",
  },
];

const games = ref([
  // ...your game data
]);
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-casino-black via-casino-darkGray to-casino-black"
  >
    <!-- Decorative background pattern -->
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

    <div class="relative z-10 max-w-7xl mx-auto px-4">
      <!-- Hero Banner (可選) -->
      <!-- <Hero /> -->

      <!-- Casino advantages section -->
      <section class="text-center mb-12 pt-8">
        <h2 class="text-3xl font-bold text-accent mb-4">Por que escolher a j1 Cassino?</h2>
        <p class="text-white/90 max-w-2xl mx-auto">
          Combinamos tecnologia de ponta e jogos emocionantes para oferecer a melhor experiência de cassino online.
        </p>
      </section>

      <!-- Featured games section -->
      <section class="mb-12">
        <h2 class="text-2xl font-bold text-accent mb-6 text-center">Jogos em Destaque</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <GameCard v-for="g in featuredGames" :key="g.title" :game="g" />
        </div>
      </section>

      <!-- Service features section -->
      <section class="mb-12">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <!-- Bônus Diários -->
          <div class="bg-gray-900/80 rounded-xl p-6 flex flex-col items-center shadow-md">
            <svg class="w-10 h-10 text-accent mb-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7"/><polyline points="9 21 9 12 15 12 15 21"/><path d="M9 7V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4"/></svg>
            <h3 class="text-lg font-bold text-accent mb-2">Bônus Diários</h3>
            <p class="text-white/80">Ganhe recompensas todos os dias ao jogar!</p>
          </div>
          <!-- Segurança Garantida -->
          <div class="bg-gray-900/80 rounded-xl p-6 flex flex-col items-center shadow-md">
            <svg class="w-10 h-10 text-accent mb-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <h3 class="text-lg font-bold text-accent mb-2">Segurança Garantida</h3>
            <p class="text-white/80">Proteção total para seus dados e transações.</p>
          </div>
          <!-- Pagamentos Rápidos -->
          <div class="bg-gray-900/80 rounded-xl p-6 flex flex-col items-center shadow-md">
            <svg class="w-10 h-10 text-accent mb-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            <h3 class="text-lg font-bold text-accent mb-2">Pagamentos Rápidos</h3>
            <p class="text-white/80">Saques e depósitos instantâneos.</p>
          </div>
        </div>
      </section>

      <!-- CTA registration section -->
      <section class="text-center py-12">
        <h2 class="text-3xl font-bold text-accent mb-4">Cadastre-se e Ganhe Bônus de Boas-Vindas!</h2>
        <p class="text-white/80 mb-6">Junte-se à j1 Cassino agora e aproveite promoções exclusivas para novos jogadores.</p>
        <button class="bg-accent text-white font-bold py-4 px-12 rounded-full shadow-xl text-xl hover:bg-primary transition">
          Registrar Agora
        </button>
      </section>

      <Footer />
    </div>
  </div>
</template>
