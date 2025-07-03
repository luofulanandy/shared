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
import Button from "../components/ui/button/Button.vue";
import logo from "../../public/img/logo.png"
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

const numOfImgs = 6; // 這頁用了幾張圖片
const randomImgsFromInts = Array.from({ length: numOfImgs }, (_, i) => i).map(
  (i) => imgs[i]
);
// console.log("Random Images from Ints:", randomImgsFromInts);
randomImgsFromInts.forEach((imgUrl) => {
  if (!imgUrl) alert("Image URL is null");
});
</script>

<template>
  <section class="py-5 text-white">
    <PromoSection :text="cardData[0]" />
    <!-- separator -->
    <section class="bg-secondary absolute w-[100vw] h-[70px] py-2">
      <h2 class="text-center text-white text-xl align-middle pt-1">
        Junte-se aos vencedores!
      </h2>
    </section>

    <section
      class="py-[80px] flex text-2xl justify-center px-4 mt-12 text-yellow-300"
    >
      <h3 class="text-center">Os jogos mais divertidos estão na J1!</h3>
    </section>
    <section class="bg-secondary py-2 text-center h-[70px]">
      <a href="" rel="nofollow noopener noreferrer">
        <Button
          variant="default"
          class="text-white rounded-sm hover:scale-110 transition duration-300"
          >CADASTRE-SE</Button
        >
      </a>
    </section>
    <div class="px-[15vw]">
      <!-- 留一個img給最下面的card -->
      <!-- <PromotionCards /> -->
      <!-- <TermsAndConditions /> -->
      <div class="row">
        <div class="col-12">
          <div class="flex justify-center align-items-center py-5">
            <img
              class="w-[100px] h-[100px]"
              :src="logo"
              alt="Novo logo da J1"
            />
            <div class="ms-3">
              <h4 class="text-yellow-300 text-xl mb-2">Acessos</h4>
              <div class="flex">
                <Button
                  variant="secondary"
                  class="text-white hover:scale-110 transition"
                >
                  Login
                </Button>
                <Button
                  variant="secondary"
                  class="text-white hover:scale-110 transition ml-4"
                >
                  Login
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="row flex justify-center">
        <div class="my-2">
          <a
            href=""
            class="text-yellow-300 text-decoration-none hover:text-white me-3"
            >Políticas de Privacidade</a
          >
          <a
            href=""
            class="text-yellow-300 text-decoration-none hover:text-white"
            >Termos e Condições</a
          >
        </div>
      </div>

      <section id="politica-privacidade" class="py-5">
        <h2 class="text-2xl text-yellow-300">Políticas de Privacidade</h2>
        <p>
          Na J1, a proteção da sua privacidade é prioridade. Suas informações
          pessoais são tratadas com total confidencialidade e utilizadas apenas
          para aprimorar nossos serviços e proporcionar uma experiência cada vez
          melhor aos jogadores.
        </p>
      </section>
      <section id="termos-condicoes" class="py-5">
        <h2 class="text-2xl text-yellow-300">Termos e Condições</h2>
        <p>
          Ao utilizar a J1, você aceita e segue todas as normas e diretrizes da
          plataforma. Leia atentamente os termos para garantir o uso correto dos
          serviços. O descumprimento pode acarretar restrições ou suspensão da
          conta.
        </p>
      </section>
    </div>
  </section>
</template>
