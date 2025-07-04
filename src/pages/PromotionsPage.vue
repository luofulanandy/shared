<template>
  <div>
    <!-- Horizontal Scroll Carousel -->
    <section id="promos" class="py-8 bg-white">
      <div class="page-wrap mx-auto px-4">
        <h2 class="text-3xl font-bold mb-8 text-center text-primary">
          Nossas Promoções
        </h2>

        <!-- Carousel Container -->
        <div class="relative">
          <!-- Left scroll button -->
          <button
            @click="scrollLeft"
            :disabled="canScrollLeft === false"
            class="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 p-1.5 rounded-full bg-white/75 hover:bg-white/95 backdrop-blur-sm shadow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-primary-100 transition-colors duration-150 opacity-75 hover:opacity-100 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              class="w-5 h-5 text-primary-600"
            >
              <path
                fill-rule="evenodd"
                d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z"
                clip-rule="evenodd"
              />
            </svg>
          </button>

          <!-- Scroll Container -->
          <div
            ref="carouselContainer"
            class="carousel-container overflow-x-auto scrollbar-hide px-10 sm:px-12"
            @scroll="updateScrollPosition"
          >
            <div class="carousel-track flex gap-6 pb-4">
              <div
                v-for="({ imgUrl, title, desc, tag }, index) in list"
                :key="index"
                :ref="
                  (el) => {
                    if (el && 'offsetWidth' in el) carouselItems[index] = el as HTMLElement;
                  }
                "
                class="carousel-item flex-shrink-0 w-80 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl shadow-xl border border-primary/20 overflow-hidden hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer"
                @click="selectCard(index)"
                :class="{
                  'ring-2 ring-primary ring-opacity-50': selectedCard === index,
                }"
              >
                <div
                  class="relative w-full h-48 flex items-center justify-center overflow-hidden"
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
                  <div
                    class="text-base text-gray-700 leading-relaxed mb-4 flex-1"
                  >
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

          <!-- Right scroll button -->
          <button
            @click="scrollRight"
            :disabled="canScrollRight === false"
            class="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 p-1.5 rounded-full bg-white/75 hover:bg-white/95 backdrop-blur-sm shadow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-primary-100 transition-colors duration-150 opacity-75 hover:opacity-100 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              class="w-5 h-5 text-primary-600"
            >
              <path
                fill-rule="evenodd"
                d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from "vue";
import Button from "@/components/ui/button/Button.vue";
import imgs from "../assets/img";

const carouselContainer = ref<HTMLElement>();
const carouselItems = ref<HTMLElement[]>([]);
const selectedCard = ref<number>(-1);
const currentPage = ref<number>(0);
const canScrollLeft = ref<boolean>(false);
const canScrollRight = ref<boolean>(true);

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

const scrollLeft = () => {
  if (carouselContainer.value) {
    const scrollAmount = 320 + 24;
    carouselContainer.value.scrollBy({
      left: -scrollAmount,
      behavior: "smooth",
    });
  }
};

const scrollRight = () => {
  if (carouselContainer.value) {
    const scrollAmount = 320 + 24;
    carouselContainer.value.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  }
};

const updateScrollPosition = () => {
  if (carouselContainer.value) {
    const scrollLeft = carouselContainer.value.scrollLeft;
    const maxScrollLeft =
      carouselContainer.value.scrollWidth - carouselContainer.value.clientWidth;

    canScrollLeft.value = scrollLeft > 0;
    canScrollRight.value = scrollLeft < maxScrollLeft;
  }
};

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

onMounted(() => {
  nextTick(() => {
    updateScrollPosition();
  });
});
</script>

<style scoped>
.carousel-container {
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
