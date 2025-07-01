<script setup lang="ts">
import PromoSection from "@/components/PromoSection.vue";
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
import { Button } from "@/components/ui/button";
import data from "../../data";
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

function getRandomImgs(n) {
  const arr = [...imgs];
  const result = [];
  n = Math.min(n, arr.length);
  for (let i = 0; i < n; i++) {
    const idx = Math.floor(Math.random() * arr.length);
    result.push(arr[idx]);
    arr.splice(idx, 1);
  }
  return result;
}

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
  max: 20,
  count: 5,
});
console.log("Random Int Array:", randomInts);

const randomImgsFromInts = [19, 14, 3, 5, 2].map((i) => imgs[i]);
// console.log("Random Images from Ints:", randomImgsFromInts);
randomImgsFromInts.forEach((imgUrl) => {
  if(!imgUrl)alert('Image URL is null');
});
</script>

<template>
  <div class="min-h-screen">
    <PromoSection />
    <section class="page-wrap relative z-10">
      <section
        v-for="(item, idx) in data.slice(0, 5)"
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

      <!-- Featured games description section (replaces old featured games) -->
      <FeaturedGamesDescription
        title="Jogos de Slot Populares na j1"
        :desc="`j1 PG Slots – A Combinação Perfeita de Gráficos e Criatividade\n\nOs jogos PG Slots disponíveis na j1 representam uma fusão extraordinária de inovação gráfica e criatividade temática, oferecendo aos jogadores uma experiência de entretenimento imersiva e cativante. Cada título PG é meticulosamente projetado com gráficos 3D de alta qualidade, animações fluidas e efeitos sonoros envolventes, transformando cada giro em uma verdadeira jornada visual. Temas diversos – desde aventuras orientais e mitologia até banquetes reais e doces encantados – são tratados com atenção cinematográfica, garantindo que nenhum jogo seja igual ao outro. A diversidade criativa se reflete em títulos como The Queen's Banquet, Mahjong Ways 2, Candy Bonanza e Fortune Tiger, todos disponíveis na seção de slots PG da j1, que cativam os jogadores não apenas com seus visuais, mas também com mecânicas envolventes e jogabilidade fluida.`"
      />
      <FeaturedGamesDescription
        title="Por Que Escolher a j1 para Sua Experiência de Cassino Online?"
        :desc="`Na j1, estamos comprometidos em proporcionar uma experiência de cassino online incomparável, que vai muito além de apenas girar os rolos. Nossa plataforma é pensada tanto para novos jogadores quanto para os mais experientes, oferecendo uma combinação perfeita de entretenimento, segurança e oportunidades de recompensa. Ao se juntar à j1, você tem acesso a uma vasta biblioteca de jogos de slot, cada um criado com temas únicos, recursos inovadores e gráficos imersivos que transportam você para diferentes mundos a cada giro. Seja você fã das clássicas máquinas de frutas ou dos modernos slots de vídeo com rodadas bônus e giros grátis, nossa seleção atende a todos os gostos e estilos de jogo.\n\nMas a emoção na j1 não para nos jogos. Acreditamos em recompensar nossos jogadores de forma generosa, por isso oferecemos uma variedade de promoções, incluindo bônus de boas-vindas, giros grátis e ofertas de cashback. Nossa interface amigável garante que você navegue facilmente pelos jogos, gerencie sua conta e acesse o suporte ao cliente sempre que precisar. Segurança é prioridade máxima, e utilizamos tecnologia de criptografia avançada para proteger suas informações pessoais e financeiras em todos os momentos.\n\nJunte-se à nossa vibrante comunidade de jogadores, participe de torneios e suba nos rankings para concorrer a prêmios exclusivos. Na j1, cada giro é uma oportunidade de emoção, grandes vitórias e momentos inesquecíveis. Descubra por que tantos jogadores escolhem a j1 como seu destino confiável de cassino online e comece hoje mesmo sua jornada rumo à fortuna!`"
      />
      <PromotionCards />
      <!-- Random image above registration CTA -->
      <section
        class="text-center py-12 px-4 bg-white rounded-2xl shadow-2xl max-w-2xl mx-auto my-12 border border-gray-200 relative overflow-hidden"
      >
        <ImgCard :imgUrl="randomImgsFromInts[2]" />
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
          Cadastre-se e Ganhe Bônus de Boas-Vindas!
        </h2>
        <p class="text-gray-700 mb-8 text-lg max-w-xl mx-auto">
          Junte-se à j1 Cassino agora e aproveite promoções exclusivas para
          novos jogadores.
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
  </div>
</template>
