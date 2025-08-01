<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";

const props = defineProps<{
  text: {
    title: string;
    desc: string;
  };
  textOnly?: boolean;
}>();
const title = props.text.title;
</script>

<template>
  <section class="px-4 pt-12 pb-4 flex mt-12 sm:mx-[50px]">
    <div class="mx-auto text-center relative justify-center">
      <div class="flex flex-col lg:flex-row items-center justify-between gap-8">
        <!-- Text Content -->
        <div class="flex flex-col items-start text-center order-2 lg:order-1">
          <h1 class="text-3xl mx-auto text-yellow-300">
            {{ title }}
          </h1>
          <p
            class="mb-6 text-lg text-white hero-desc"
            v-html="props.text.desc"
          ></p>
          <a
            v-if="!textOnly"
            href="#Registrar"
            rel="nofollow noopener"
            title="Cadastre-se no 36t"
            class="mx-auto"
          >
            <Button
              variant="default"
              class="text-xs sm:text-sm transition-all hover:scale-110 duration-300 font-bold"
            >
              CADASTRE-SE
            </Button>
          </a>
        </div>

        <!-- Image -->
        <div
          v-if="!textOnly"
          class="order-1 lg:order-2 flex justify-center lg:justify-end hover:scale-110 transition"
        >
          <a
            href="#"
            target="_blank"
            class="w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] lg:w-[480px] lg:h-[480px]"
            title="Ver detalhes do 36t"
          >
            <img
              src="/logo/36t.png"
              alt="Logo 36t.com"
              class="hero-logo w-full h-full object-contain"
            />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
