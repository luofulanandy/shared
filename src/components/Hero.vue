<template>
  <div
    class="w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] overflow-hidden relative"
  >
    <Swiper
      :effect="'fade'"
      :loop="true"
      :pagination="{ clickable: true }"
      :autoplay="{ delay: 100000 }"
      :modules="[EffectFade, Pagination, Autoplay]"
      class="w-full h-full"
    >
      <SwiperSlide v-for="(banner, idx) in banners" :key="idx">
        <a
          target="_blank"
          rel="nofollow"
          class="block w-full h-full relative group"
        >
          <img
            :src="banner.imgUrl"
            :alt="banner.alt"
            class="w-full h-full object-cover transition-transform duration-700"
          />

          <!-- Overlay content -->
          <a
            href="#"
            class="absolute inset-0 z-20 flex items-center justify-center cursor-pointer group"
            style="text-decoration: none"
          >
            <div class="text-center text-white px-4">
              <p
                class="text-sm sm:text-base md:text-lg text-white/90 max-w-md mx-auto"
                style="text-shadow: 0 2px 8px #000, 0 0 2px #000"
              >
                Os melhores jogos de casino online com jackpots incríveis!
              </p>
            </div>
          </a>
        </a>
      </SwiperSlide>
    </Swiper>
  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { EffectFade, Pagination, Autoplay } from "swiper/modules";
import { ref } from "vue";
import Images from "../assets/cartoon";
const banners = ref([]);

Images.slice(-4,-3).forEach((url) => {
  banners.value = [...banners.value, { imgUrl: url }];
});
console.log(banners.value);
</script>

<style scoped>
:deep(.swiper-pagination-bullet) {
  background: rgba(255, 255, 255, 0.5);
  opacity: 0.7;
}

:deep(.swiper-pagination-bullet-active) {
  background: #ffd700;
  opacity: 1;
}
</style>
