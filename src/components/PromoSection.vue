<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";

const props = defineProps<{
  text: {
    title: string;
    desc: string;
  };
}>();
const title = props.text.title;
</script>

<template>
  <section class="px-4 pt-12 pb-4 flex mt-12 sm:mx-[15vw] ml-16">
    <div class="mx-auto text-center relative justify-center">
      <div class="flex flex-col lg:flex-row">
        <!-- col -->
        <div
          class="w-[80vw] sm:w-[350px] mr-8 flex flex-col items-start ml-0 text-start"
        >
          <h2 class="text-2xl mb-4 text-yellow-300">
            {{ title }}
          </h2>
          <p class="mb-6 text-lg text-white hero-desc">{{ props.text.desc }}</p>
          <a
            href="#Registrar"
            rel="nofollow noopener"
            title="Cadastre-se no J1"
          >
            <Button
              variant="default"
              class="text-xs sm:text-sm transition-all hover:scale-110 duration-300 font-bold"
            >
              CADASTRE-SE
            </Button>
          </a>
        </div>
        <div
          class="mb-8 mt-4 flex justify-start lg:justify-end hover:scale-110 transition"
        >
          <a
            href="#"
            target="_blank"
            rel="nofollow noopener"
            class="w-[320px] h-[320px] sm:w-[480px] sm:h-[480px]"
            title="Ver detalhes do J1"
          >
            <img src="/img/J1.com.png" alt="" class="rounded-2xl" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
