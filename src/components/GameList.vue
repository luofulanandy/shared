<template>
  <section
    :id="props.title"
    aria-labelledby="featured-title"
    class="mb-6 px-2 sm:px-4"
  >
    <!-- Title row -->
    <div class="container text-center">
      <h2 id="featured-title" class="mb-4 text-xl font-semibold text-white">
        {{ props.title }}
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div v-for="(game, idx) in props.games" :key="game.title">
          <div
            class="card h-100 shadow-sm game-card overflow-hidden rounded-xl bg-gradient-to-br from-casino-darkGray to-casino-black border border-casino-gold/20"
          >
            <div class="img-wrapper aspect-[4/3] overflow-hidden rounded-t-xl">
              <img
                :src="game.imgUrl"
                class="card-img-top game-img w-full h-full object-cover"
                :alt="game.title"
              />
            </div>
            <div class="card-body p-3">
              <h5
                class="card-title text-white text-base font-semibold text-center"
              >
                {{ game.title }}
              </h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { ref, onMounted } from "vue";
const props = defineProps({
  title: String,
  games: Array,
});
// console.log(JSON.stringify(props.games));

onMounted(async () => {});
</script>
<style scoped>
.card {
  background: linear-gradient(135deg, #232526 0%, #414345 100%);
}
.img-wrapper {
  height: 0;
  padding-bottom: 75%;
  position: relative;
}
.img-wrapper img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
