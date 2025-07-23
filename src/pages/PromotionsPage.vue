<template>
  <div>
    <!-- Promotions Grid -->
    <section id="promos" class="py-8 bg-white">
      <div class="page-wrap mx-auto px-4">
        <h2 class="text-3xl font-bold mb-8 text-center text-primary">
          Nossas Promoções
        </h2>

        <!-- Grid Container -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="({ imgUrl, title, desc, tag }, index) in list"
            :key="index"
            class="flex-shrink-0 w-full bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl shadow-xl border border-primary/20 overflow-hidden hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col"
            @click="selectCard(index)"
            :class="{
              'ring-2 ring-primary ring-opacity-50': selectedCard === index,
            }"
          >
            <div
              class="relative flex items-center justify-center overflow-hidden"
            >
              <img
                :src="imgUrl"
                :alt="`Promoção: ${title}`"
                class="w-full h-full object-cover object-top"
              />
              <span
                v-if="tag"
                :class="[
                  'absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wide',
                  'bg-primary',
                ]"
              >
                {{ tag }}
              </span>
            </div>
            <div class="flex-1 flex flex-col p-6">
              <div
                class="text-xl font-extrabold text-primary mb-2 leading-tight"
              >
                {{ title }}
              </div>
              <div class="text-base text-gray-700 leading-relaxed mb-4 flex-1">
                {{ truncateText(desc, 120) }}
              </div>
              <Button
                class="inline-block mt-auto bg-gradient-to-r from-primary to-secondary text-white font-semibold py-2 px-4 rounded-lg shadow hover:brightness-110 transition-colors duration-200 text-center"
                @click.stop="handleCardAction(index)"
              >
                Saiba Mais
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from "vue";
import Button from "@/components/ui/button/Button.vue";
import imgs from "../assets/img";

const selectedCard = ref<number>(-1);

const list = ref([
  {
    imgUrl: imgs[8],
    title: "Bônus de Boas-Vindas VIP",
    desc: "Cadastre-se hoje e receba um bônus exclusivo de 150% no seu primeiro depósito, além de 50 rodadas grátis em nossos slots mais populares.",
    tag: "NOVO",
  },
  {
    imgUrl: imgs[7],
    title: "Cashback Semanal",
    desc: "Receba até 20% de cashback toda semana nas suas apostas em jogos de mesa e slots.",
    tag: "HOT",
  },
  {
    imgUrl: imgs[6],
    title: "Torneio de Slots",
    desc: "Participe do nosso torneio mensal de slots e concorra a prêmios incríveis em dinheiro!",
    tag: "EXCLUSIVO",
  },
  {
    imgUrl: imgs[5],
    title: "VIP Club",
    desc: "Entre para o nosso clube VIP e tenha acesso a benefícios exclusivos, cashback especial e atendimento prioritário.",
    tag: "VIP",
  },
  {
    imgUrl: imgs[4],
    title: "Rodadas Grátis",
    desc: "Ganhe rodadas grátis em slots populares toda semana!",
    tag: "NOVO",
  },
]);

const truncateText = (text: string, maxLength: number): string => {
  if (text.length > maxLength) {
    return text.slice(0, maxLength) + "...";
  }
  return text;
};

const handleCardAction = (index: number) => {
  // Handle card action - you can customize this based on your needs
  console.log(`Card ${index} clicked`);
  // Example: router.push(`/promotion/${index}`);
};

const selectCard = (index: number) => {
  selectedCard.value = index;
};
</script>

<style scoped>
.grid {
  display: grid;
}
</style>
