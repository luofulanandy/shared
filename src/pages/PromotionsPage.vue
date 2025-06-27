<template>
  <section class="page-wrap">
    <h2 class="heading-2 text-center text-casino-gold mb-8">🎁 Promoções e Ofertas Especiais</h2>
    <div class="relative">
      <!-- Casino-themed background -->
      <div class="absolute inset-0 bg-gradient-to-br from-casino-black via-casino-darkGray to-casino-black opacity-80 rounded-2xl z-0"></div>
      <!-- Horizontal scrollable carousel -->
      <div class="relative z-10 overflow-x-auto flex space-x-6 py-4 px-2 scrollbar-thin scrollbar-thumb-casino-gold/60 scrollbar-track-transparent">
        <div v-for="({ imgUrl, title, desc, link, tag }, index) in list" :key="index" class="min-w-[320px] max-w-xs flex-shrink-0">
          <div class="bg-gradient-to-br from-casino-gold/80 to-casino-red/80 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300 overflow-hidden border-2 border-casino-gold/40 relative">
            <a :href="link" target="_blank" rel="nofollow" class="block focus:outline-none" :aria-label="title">
              <div class="relative w-full h-48">
                <img :src="imgUrl" :alt="`Imagem da Promoção: ${title}`" class="w-full h-full object-cover" />
                <span v-if="tag" class="absolute top-3 right-3 bg-casino-black text-casino-gold text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  {{ tag === 'NOVO' ? 'NOVO' : tag }}
                </span>
              </div>
              <div class="p-4">
                <div class="text-lg font-bold text-casino-black mb-1">{{ title }}</div>
                <div class="text-sm text-casino-black/80 leading-relaxed">{{ desc }}</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, onMounted } from "vue";

interface ListItem {
  imgUrl: string;
  title: string;
  desc: string;
  link: string;
  tag?: string;
}

const list = reactive<ListItem[]>([
  {
    imgUrl: '',
    title: "Bônus de Boas-Vindas VIP",
    desc: "Cadastre-se hoje e receba um bônus exclusivo de 150% no seu primeiro depósito, além de 50 rodadas grátis em nossos slots mais populares.",
    link: "",
    tag: "NOVO",
  },
  {
    imgUrl: '',
    title: "Cashback Semanal",
    desc: "Receba até 20% de cashback toda semana nas suas apostas em jogos de mesa e slots.",
    link: "",
    tag: "HOT",
  },
  {
    imgUrl: '',
    title: "Torneio de Slots",
    desc: "Participe do nosso torneio mensal de slots e concorra a prêmios incríveis em dinheiro!",
    link: "",
    tag: "EXCLUSIVO",
  },
]);

// Use Unsplash for casino promo images
async function fetchPromoImages() {
  const urls = await (await import('@/utils/global')).fetchUnsplashImages('casino promotion', 3);
  for (let i = 0; i < list.length; i++) {
    list[i].imgUrl = urls[i] || '';
  }
}

onMounted(fetchPromoImages);
</script>

<style scoped>
.scrollbar-thin {
  scrollbar-width: thin;
}
.scrollbar-thumb-casino-gold\/60 {
  scrollbar-color: #FFD70099 #0000;
}
</style>
