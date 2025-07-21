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
  <section class="px-4 pt-12 pb-4 flex mt-12 sm:mx-[15vw]">
    <div class="mx-auto text-center relative justify-center">
      <div class="flex flex-col lg:flex-row items-center lg:justify-center">
        <div
          class="sm:w-[300px] flex flex-col items-start lg:items-start ml-0 text-left mr-12"
        >
          <h1 class="text-3xl mb-4 text-yellow-300">
            {{ title }}
          </h1>
          <p class="mb-6 text-lg text-white hero-desc">{{ props.text.desc }}</p>
          <a
            href="#Registrar"
            rel="nofollow noopener"
            title="Cadastre-se no J1"
          >
            <Button
              variant="default"
              class="text-xs sm:text-sm transition-all hover:scale-110  duration-300 font-bold"
            >
              CADASTRE-SE
            </Button>
          </a>
        </div>
        <div
          class="mb-8 lg:mb-0 flex justify-start lg:justify-end hover:scale-110 transition"
        >
          <a
            href=""
            target="_blank"
            rel="nofollow noopener"
            class="w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] align-left"
            title="Ver detalhes do J1"
          >
            <img
              src="../../public/img/J1.com.png"
              alt=""
              srcset=""
              class="rounded-2xl"
            />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
