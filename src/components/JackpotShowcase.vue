<template>
  <div class="space-y-6">
    <!-- Announcement Bar -->
    <div
      class="bg-gradient-to-r from-casino-black via-casino-darkGray to-casino-black p-3 flex flex-col sm:flex items-center space-y-3 sm:space-y-0 sm:space-x-3 shadow-lg rounded-lg border border-casino-gold/20 max-w-full sm:max-w-2xl mx-auto"
    >
      <!-- Scrolling Announcements -->
      <div class="flex-grow w-full overflow-hidden h-auto sm:h-8">
        <div class="animate-[vertical-scroll-3-items_20s_ease-in-out_infinite]">
          <div
            class="h-8 flex flex-col sm:flex-row items-start sm:items-center text-xs sm:text-sm text-white space-y-2 sm:space-y-0"
          >
            <!-- Promo Announcement -->
            <div
              class="inline-block animate-[horizontal-scroll-item2_18s_linear_infinite]"
            >
              <span class="block sm:inline pr-8">
                Promoção:
                <strong class="text-casino-gold">Bônus de 100%</strong> no
                depósito!
                <a
                  href="#"
                  class="text-casino-red font-semibold hover:text-casino-redLight hover:underline ml-2"
                  >Aproveite Já</a
                >
                🔥
              </span>
            </div>
            <!-- New Games Announcement -->
          </div>
        </div>
      </div>

      <!-- Notification Button -->
      <a href="#" class="flex-shrink-0 relative group mt-2 sm:mt-0" title="Ver notificações">
        <div
          class="w-8 h-8 bg-casino-red rounded-full flex items-center justify-center group-hover:bg-casino-redLight transition-colors duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            class="w-5 h-5 text-white"
            fill="currentColor"
          >
            <path
              d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H5.17L4 17.17V4H20V16Z"
            />
          </svg>
        </div>
        <span
          class="absolute -top-1.5 -right-1.5 flex items-center justify-center h-5 min-w-[1.25rem] px-1 bg-casino-gold text-casino-black text-xs font-bold rounded-full animate-pulse"
        >
          3
        </span>
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, defineProps } from "vue";

const props = defineProps({
  title: {
    type: String,
    default: "",
  },
  amount: {
    type: Number,
    required: true,
  },
  backgroundImage: {
    type: String,
    default: "",
  },
});

const formattedAmount = computed(() => props.amount);
</script>

<style scoped>
@keyframes vertical-scroll-3-items {
  0%,
  33.33% {
    transform: translateY(0);
  }
  33.34%,
  66.66% {
    transform: translateY(-33.33%);
  }
  66.67%,
  100% {
    transform: translateY(-66.66%);
  }
}

@keyframes horizontal-scroll-item1 {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

@keyframes horizontal-scroll-item2 {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

@keyframes horizontal-scroll-item3 {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}
</style>
