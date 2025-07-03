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
    <section class="bg-primary absolute w-[100vw] py-2 mt-6">
      <h2 class="text-center text-white">Junte-se aos vencedores!</h2>
    </section>

    <section class="py-[80px] flex text-2xl justify-center mt-12 text-yellow-300">
      <h3>Os jogos mais divertidos estão na J1!</h3>
    </section>
    <section class="bg-primary py-2 text-center">
      <a href="" rel="nofollow noopener noreferrer">
        <Button
          class="text-white rounded-sm bg-secondary hover:scale-110 transition duration-300"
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
              src="../../public/img/logo.jpg"
              alt="Novo logo da J1"
            />
            <div class="ms-3">
              <h4 class="text-yellow-300 text-xl mb-2">Acessos</h4>
              <div class="flex">
                <Button class="bg-secondary text-white hover:scale-110 transition "> Login </Button>
                <Button class="bg-secondary text-white  hover:scale-110 transition ml-4"> Login </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="row flex justify-center ">
        <div class="col-12 my-2">
          <a href="" class="text-yellow-300 text-decoration-none hover:text-white me-3"
            >Políticas de Privacidade</a
          >
          <a href="" class="text-yellow-300 text-decoration-none hover:text-white"
            >Termos e Condições</a
          >
        </div>
      </div>

      <section id="politica-privacidade" class="container py-5">
        <h2 class="text-2xl text-yellow-300">Políticas de Privacidade</h2>
        <p>
          A J1 valoriza a privacidade de seus usuários e está empenhada em
          proteger todas as informações pessoais fornecidas durante o uso de
          nossos serviços. Todos os dados coletados são utilizados
          exclusivamente para fins de melhoria contínua da experiência de nossos
          jogadores.
        </p>
      </section>
      <section id="termos-condicoes" class="container py-5">
        <h2 class="text-2xl text-yellow-300">Termos e Condições</h2>
        <p>
          Os usuários da J1 concordam em respeitar todas as regras e
          regulamentos estabelecidos. É importante ler e entender todos os
          termos antes de utilizar nossos serviços. A violação destes termos
          pode resultar em penalizações ou na suspensão da conta.
        </p>
      </section>
    </div>
  </section>
</template>
