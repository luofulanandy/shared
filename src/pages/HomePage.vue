<script setup lang="ts">
import PromoSection from "../components/PromoSection.vue";
import Hero from "@/components/Hero.vue";
import GameCard from "@/components/GameCard.vue";
import GameList from "@/components/GameList.vue";
import PromotionalBanner from "@/components/PromotionalBanner.vue";
import Footer from "@/components/Footer.vue";
import FeaturedGamesDescription from "@/components/FeaturedGamesDescription.vue";
import PromotionCards from "@/components/PromotionCards.vue";
import TermsAndConditions from "@/components/TermsAndConditions.vue";
import ImgCard from "@/components/ImgCard.vue";
import imgs from "@/assets/img";
import { ref } from "vue";
import { cardData, text } from "../../data";
// Featured games for the highlight section
const featuredGames = [
  {
    id: "Roleta Relâmpago",
    title: "Roleta Relâmpago",
    img: imgs[0],
    image: imgs[0],
    provider: "j1",
    rating: 5,
  },
  {
    id: "Mega 777",
    title: "Mega 777",
    img: imgs[1],
    image: imgs[1],
    provider: "j1",
    rating: 4,
  },
  {
    id: "Caça-Níquel do Dragão",
    title: "Caça-Níquel do Dragão",
    img: imgs[2],
    image: imgs[2],
    provider: "j1",
    rating: 4,
  },
  {
    id: "Bacará VIP",
    title: "Bacará VIP",
    img: imgs[3],
    image: imgs[3],
    provider: "j1",
    rating: 5,
  },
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

function getRandomIntArray({ min, max, count }) {
  const arr = [];
  min = Math.ceil(min);
  max = Math.floor(max);
  const range = max - min + 1;
  if (count > range) throw new Error("Count exceeds range of unique values");
  const used = new Set();
  while (arr.length < count) {
    const num = Math.floor(Math.random() * range) + min;
    if (!used.has(num)) {
      arr.push(num);
      used.add(num);
    }
  }
  return arr;
}

const randomInts = getRandomIntArray({
  min: 0,
  max: 16,
  count: 5,
});
console.log("Random Int Array:", randomInts);

const numOfImgCards = 6;
const randomImgsFromInts = Array.from(
  { length: numOfImgCards },
  (_, i) => i
).map((i) => imgs[i]);
// console.log("Random Images from Ints:", randomImgsFromInts);
randomImgsFromInts.forEach((imgUrl) => {
  if (!imgUrl) alert("Image URL is null");
});
</script>

<template>
  <section class="page-wrap">
    <PromoSection :text="cardData[0]" />
    <!-- 留一個img給最下面的card -->
    <section
      v-for="(item, idx) in cardData.slice(1, numOfImgCards - 1)"
      :key="item.title"
      class="text-center mb-12 pt-8"
    >
      <ImgCard :imgUrl="randomImgsFromInts[idx]" />
      <h2 class="text-3xl font-extrabold mb-4 text-gray-900">
        {{ item.title }}
      </h2>
      <p class="text-gray-700 max-w-2xl mx-auto">
        {{ item.desc }}
      </p>
    </section>

    <template v-for="(item, idx) in text.whyChoose" :key="idx">
      <FeaturedGamesDescription :title="item.title" :desc="item.desc" />
    </template>
    <PromotionCards />
    <!-- Random image above registration CTA -->
    <section
      class="text-center py-12 px-4 bg-white rounded-2xl shadow-2xl max-w-2xl mx-auto my-12 border border-gray-200 relative overflow-hidden"
    >
      <ImgCard :imgUrl="randomImgsFromInts[randomImgsFromInts.length - 1]" />
      <div
        class="absolute inset-0 opacity-5 pointer-events-none"
        style="
          background-image: radial-gradient(
            circle at 30% 30%,
            #000 1px,
            transparent 1px
          );
          background-size: 24px 24px;
        "
      ></div>
      <h2 class="text-3xl font-extrabold mb-4 text-primary drop-shadow mt-8">
        {{ text.signUpNow.title }}
      </h2>
      <p class="text-gray-700 mb-8 text-lg max-w-xl mx-auto">
        {{ text.signUpNow.desc }}
      </p>
      <button
        class="bg-primary text-white font-bold py-4 px-12 rounded-full shadow-lg text-xl hover:scale-105 transition-all duration-300 border-2 border-primary"
      >
        Registrar Agora
      </button>
    </section>

    <!-- Terms and Conditions section -->
    <TermsAndConditions />
  </section>
</template>
