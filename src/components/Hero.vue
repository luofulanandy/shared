<template>
  <div class="w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] overflow-hidden relative">
    <!-- Background overlay for better text readability -->
    <div class="absolute inset-0 bg-gradient-to-r from-casino-black/60 via-casino-black/40 to-casino-black/60 z-10"></div>
    
    <Swiper :effect="'fade'" :loop="true" :pagination="{ clickable: true }" :autoplay="{ delay: 3000 }" :modules="[EffectFade, Pagination, Autoplay]" class="w-full h-full">
      <SwiperSlide v-for="(banner, idx) in banners" :key="idx">
        <a target="_blank" rel="nofollow" class="block w-full h-full relative group">
          <img
            :src="banner.imgUrl"
            :alt="banner.alt"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          <!-- Overlay content -->
          <a href="#" class="absolute inset-0 z-20 flex items-center justify-center cursor-pointer group" style="text-decoration: none;">
            <div class="text-center text-white px-4">
              <p class="text-sm sm:text-base md:text-lg text-white/90 max-w-md mx-auto" style="text-shadow: 0 2px 8px #000, 0 0 2px #000;">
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
import { fetchUnsplashImages } from "@/utils/global";

const banners = ref([]);

// Fetch casino-themed images
fetchUnsplashImages("casino slot machine").then((urls) => {
  banners.value = urls.map((url) => ({ imgUrl: url }));
});
</script>

<style scoped>
:deep(.swiper-pagination-bullet) {
  background: rgba(255, 255, 255, 0.5);
  opacity: 0.7;
}

:deep(.swiper-pagination-bullet-active) {
  background: #FFD700;
  opacity: 1;
}
</style>
