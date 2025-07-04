<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";

const props = defineProps<{
  text: {
    title: string;
    desc: string;
  };
}>();
</script>

<template>
  <section class="pt-12 pb-4 flex mt-12 sm:mx-[15vw]">
    <div class="container mx-auto px-4 text-center">
      <div class="flex flex-col lg:flex-row items-center lg:justify-between">
        <div
          class="lg:w-1/3 flex flex-col items-start lg:items-start ml-0 text-left"
        >
          <h1 class="text-3xl mb-4 text-yellow-300">
            J1 - {{ props.text.title }}
          </h1>
          <p class="mb-6 text-lg text-white">J1 {{ props.text.desc }}</p>
          <a href="" target="_blank" rel="nofollow noopener">
            <Button
              variant="default"
              class="bg-primary hover:scale-110 mb-4 font-semibold py-3 px-8 rounded-lg shadow transition duration-200"
            >
              CADASTRE-SE
            </Button>
          </a>
        </div>
        <div
          class="sm:w-[520px] sm:h-[520px] mb-8 lg:mb-0 flex justify-start lg:justify-end hover:scale-110 transition"
        >
          <a
            href=""
            target="_blank"
            rel="nofollow noopener"
            class="sm:w-[512px] sm:h-[512px] align-left"
          >
            <img
              src="../../public/img/J1logo.png"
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
