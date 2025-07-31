<script setup lang="ts">
import { ref, onMounted } from 'vue';

const ldJson = ref({ headline: '' });
const externalLinks = [
  {
    icon: "YoutubeIcon",
    href: "https://www.youtube.com/channel/UClLcksIQsuhggEv2TU8_dnA",
    label: "Junte-se Agora",
  },
  // {
  //   href: "https://muitobomblogbr.com",
  //   label: "Jogue Junto",
  // },
  {
    icon: "RssIcon",
    href: "https://brblogonline.com",
    label: "Jogue Junto",
  },
  {
    icon: "SquareArrowOutUpRightIcon",
    href: "https://8u21.top/",
    label: "Melhores marcas de caça-níqueis 8U",
  },
  {
    icon: "ExternalLinkIcon",
    href: "https://9d39.top/",
    label: "9D O site de caça-níqueis mais confiável",
  },
];

onMounted(() => {
  const element = document.getElementById("36t-ldjson");
  if (element) {
    ldJson.value = JSON.parse(element.textContent);
  }
});
</script>

<template>
  <footer class="flex justify-center text-center text-white py-5 mx-[20vw]">
    <div>
      <img
        src="/logo/36t.com.png"
        alt="Logo 36t.com no rodapé"
        width="100px"
        height="100px"
        class="mx-auto my-2"
      />
      <div>{{ ldJson.headline }}</div>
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
              <component :is="link.icon" class="w-[40px] h-[40px]" />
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
      <small>© 2025 36t.com — Todos os direitos reservados.</small>
    </div>
  </footer>
</template>
