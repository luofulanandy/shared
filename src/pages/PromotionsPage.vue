<template>
  <section class="page-wrap">
    <h2 class="heading-2 text-center mb-8">🎁 Promoções e Ofertas Especiais</h2>
    <div class="w-full max-w-5xl mx-auto px-2 sm:px-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="({ imgUrl, title, desc, link, tag }, index) in list"
          :key="index"
          class="flex flex-col bg-white rounded-2xl shadow-xl border-2 border-casino-gold/40 overflow-hidden hover:shadow-2xl transition-shadow duration-300"
        >
          <div
            class="relative w-full h-48 bg-gray-100 flex items-center justify-center img-wrapper aspect-[4/3] overflow-hidden rounded-t-xl"
          >
            <img
              :src="imgUrl"
              :alt="`Imagem da Promoção: ${title}`"
              class="w-full h-full object-cover"
            />
            <span
              v-if="tag"
              class="absolute top-3 right-3 bg-casino-black text-casino-gold text-xs font-bold px-3 py-1 rounded-full shadow-md"
            >
              {{ tag === "NOVO" ? "NOVO" : tag }}
            </span>
          </div>
          <div class="flex-1 flex flex-col p-5">
            <div class="text-lg font-bold text-casino-black mb-2">
              {{ title }}
            </div>
            <div
              class="text-sm text-casino-black/80 leading-relaxed mb-4 flex-1"
            >
              {{ desc }}
            </div>
            <a
              :href="link || '#'"
              target="_blank"
              rel="nofollow"
              class="inline-block mt-auto bg-casino-gold text-casino-black font-semibold py-2 px-4 rounded-lg shadow hover:bg-casino-gold/90 transition-colors duration-200 text-center"
            >
              Mais Informações
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive } from "vue";
// import { fetchUnsplashImages } from "@/utils/global";
import imgs from "../assets/cartoon";
interface ListItem {
  imgUrl: string;
  title: string;
  desc: string;
  link: string;
  tag?: string;
}
const list = reactive<ListItem[]>([
  {
    imgUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    title: "Bônus de Boas-Vindas VIP",
    desc: "Cadastre-se hoje e receba um bônus exclusivo de 150% no seu primeiro depósito, além de 50 rodadas grátis em nossos slots mais populares.",
    link: "",
    tag: "NOVO",
  },
  {
    imgUrl:
      "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=600&q=80",
    title: "Cashback Semanal",
    desc: "Receba até 20% de cashback toda semana nas suas apostas em jogos de mesa e slots.",
    link: "",
    tag: "HOT",
  },
  {
    imgUrl:
      "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80",
    title: "Torneio de Slots",
    desc: "Participe do nosso torneio mensal de slots e concorra a prêmios incríveis em dinheiro!",
    link: "",
    tag: "EXCLUSIVO",
  },
  {
    imgUrl:
      "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=600&q=80",
    title: "Cashback Semanal",
    desc: "Receba até 20% de cashback toda semana nas suas apostas em jogos de mesa e slots.",
    link: "",
    tag: "HOT",
  },
  {
    imgUrl:
      "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80",
    title: "Torneio de Slots",
    desc: "Participe do nosso torneio mensal de slots e concorra a prêmios incríveis em dinheiro!",
    link: "",
    tag: "EXCLUSIVO",
  },
  {
    imgUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    title: "Slots",
    desc: "Participe do nosso torneio mensal de slots e concorra a prêmios incríveis em dinheiro!",
    link: "",
    tag: "EXCLUSIVO",
  },
]);
list.forEach((item, i) => {
  item.imgUrl = imgs[4 + i];
});
</script>

<style scoped>
.page-wrap {
  margin-bottom: 3rem;
}
</style>
