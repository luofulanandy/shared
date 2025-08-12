<script setup lang="ts">
import { ref, onMounted } from "vue";

const ldJson = ref({ title: "5500bet – Cassino Online da 5500bet no Brasil" });
const externalLinks = [
  {
    icon: "fa-brands fa-youtube",
    href: "https://www.youtube.com/channel/UClLcksIQsuhggEv2TU8_dnA",
    label: "Junte-se Agora",
  },
  // {
  //   href: "https://muitobomblogbr.com",
  //   label: "Jogue Junto",
  // },
  {
    icon: "fa-solid fa-blog",
    href: "https://brblogonline.com",
    label: "Jogue Junto",
  },
  {
    icon: "fa-solid fa-newspaper",
    href: "https://www.toponlinebr.com/",
    label: "Jogue Junto",
  },
  {
    icon: "fa-solid fa-arrow-up-from-bracket",
    href: "https://95bcom-95b.com",
    label: "Melhores marcas de caça-níqueis 8U",
  },
  {
    icon: "fa-solid fa-arrow-up-right-from-square",
    href: "https://www.55ccom-55c.com",
    label: "9D O site de caça-níqueis mais confiável",
  },
];
</script>

<template>
  <footer class="flex justify-center text-center text-white py-5 mx-[20vw]">
    <div>
      <img
        src="/logo/5500bet.png"
        alt="Logo 5500bet no rodapé"
        width="100px"
        height="100px"
        class="mx-auto my-2"
      />
      <div>{{ ldJson.title }}</div>
      <!-- external links -->
      <div class="flex justify-center mt-6">
        <div class="flex-col">
          <div class="flex gap-4">
            <a
              v-for="link in externalLinks"
              :key="link.href"
              :href="link.href"
              class="flex items-center py-2 hover:text-white transition-colors text-lg font-medium"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i :class="[link.icon, 'text-3xl']" />
              <!-- {{ link.label }} -->
            </a>
          </div>
        </div>
        <br />
      </div>
      <small
        >Rua Haddock Lobo, 595 – Cerqueira César, CEP 01414-001, São Paulo - SP,
        Brasil</small
      ><br />
      <small>© 2025 5500bet — Todos os direitos reservados.</small>
    </div>
  </footer>
</template>
