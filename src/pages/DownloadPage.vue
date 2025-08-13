<template>
  <div class="page-wrap mx-auto px-4 py-4 max-w-screen-md text-center">
    <PromoSection :text="heroText" :textOnly="true" />
    <div class="space-y-6">
      <Card
        v-for="({ emoji, title, desc }, index) in data.list"
        :key="title"
        class="shadow-md px-6 py-5 mb-6"
      >
        <div class="flex items-start gap-4">
          <div class="flex flex-col text-left">
            <CardTitle class="py-4">
              {{ emoji }}
              {{ title }}</CardTitle
            >
            <p>{{ desc }}</p>
          </div>
        </div>
      </Card>
    </div>
    <!-- APK -->
    <div class="text-xl font-semibold text-white mb-5 flex items-center mt-4">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        class="w-7 h-7 text-white mr-2"
      >
        <path
          d="M18.596 2.501S16.83 1 12.003 1C7.175 1 5.408 2.501 5.408 2.501L3 4.909V16.5h18V4.909L18.596 2.501zM7.5 10.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm9 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM5 18.5c0 .828.672 1.5 1.5 1.5h11c.828 0 1.5-.672 1.5-1.5V17H5v1.5z"
        ></path>
      </svg>
      Instalação no Android
    </div>

    <div class="space-y-6">
      <Card
        v-for="({ title, desc }, index) in data.cards"
        :key="title"
        class="bg-card rounded-lg shadow-md px-6 py-5"
      >
        <CardTitle class="text-left py-2">
          {{ title }}
        </CardTitle>

        <div class="flex items-start gap-4">
          <!-- Content: Takes remaining space -->
          <div class="flex flex-col text-left">
            <div class="">
              <p>{{ desc }}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>

    <div>
      <div v-for="(section, index) in iosSections" :key="index">
        <div
          class="mt-4 text-xl font-semibold text-white mb-5 flex items-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="w-7 h-7 text-white mr-2"
          >
            <path
              d="M18.596 2.501S16.83 1 12.003 1C7.175 1 5.408 2.501 5.408 2.501L3 4.909V16.5h18V4.909L18.596 2.501zM7.5 10.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm9 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM5 18.5c0 .828.672 1.5 1.5 1.5h11c.828 0 1.5-.672 1.5-1.5V17H5v1.5z"
            ></path>
          </svg>
          <font style="vertical-align: inherit">
            <font style="vertical-align: inherit">
              {{ section.title }}
            </font>
          </font>
        </div>
        <div class="p-4 sm:p-6 bg-primaryrounded-lg shadow-md">
          <div class="flex items-start space-x-3">
            <div class="flex-shrink-0 pt-1" v-html="section.iconSvg"></div>
            <p class="leading-relaxed" v-html="section.description"></p>
          </div>
        </div>

        <a
          :href="section.downloadLink"
          target="_blank"
          rel="nofollow"
          class="m-8 inline-flex items-center justify-center font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-150 bg-[#4B5563] text-white hover:bg-[#374151] focus:ring-[#4B5563] py-2.5 px-6 sm:py-3 sm:px-8 text-base sm:text-lg"
        >
          <div style="vertical-align: inherit">
            <div style="vertical-align: inherit">
              {{ section.downloadText }}
            </div>
          </div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 20 20"
            class="w-5 h-5 ml-2"
          >
            <path
              fill-rule="evenodd"
              d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
              clip-rule="evenodd"
            ></path>
          </svg>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import PromoSection from "@/components/PromoSection.vue";
import Card from "@/components/ui/card/Card.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import { useRouteBasedText } from "@/composables/useRouteBasedText.js";
// Use route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  list: [
    {
      emoji: "📱",
      title: "Obtenha o App 5500bet e Aposte de Qualquer Local",
      desc: `Faça o download do aplicativo oficial para jogar slots, roleta e apostas esportivas diretamente no smartphone. Sistema compacto, melhorias frequentes e assistência em português para apostar com simplicidade.`,
    },
    {
      emoji: "⚡",
      title: "Configuração Simples e Veloz",
      desc: `Complete a instalação em alguns minutos e inicie o uso de todas as funcionalidades do 5500bet. Preparado para apostar em segundos.`,
    },
    {
      emoji: "🎮",
      title: "Vivência Completa do Site no Seu Smartphone",
      desc: `Aproveite cassino ao vivo, jogos de mesa e apostas em tempo real com a mesma confiabilidade do computador — adaptado para dispositivos móveis.`,
    },
    {
      emoji: "💳",
      title: "Deposite e Saque com Pix",
      desc: `Execute transações velozes e seguras via Pix diretamente pelo aplicativo, com total conveniência.`,
    },
    {
      emoji: "🎁",
      title: "Ofertas e Rodadas Gratuitas no App",
      desc: `Ative recompensas semanais, receba bônus de boas-vindas e libere rodadas grátis para aprimorar suas apostas.`,
    },
    {
      emoji: "🔒",
      title: "Segurança e Confiabilidade Garantidas",
      desc: `Utilize criptografia avançada e sistemas antifraude para manter sua conta protegida. Aposte com tranquilidade e aproveite a diversão.`,
    },
  ],
  cards: [
    {
      title: "Configure e Inicie a Jogar em Alguns Minutos",
      desc: "Siga as instruções, complete a instalação e acesse sua conta para aproveitar todos os recursos do app 5500bet.",
    },
    {
      title: "Funciona com Android e iOS",
      desc: "Aplicativo compacto e confiável, adaptado para diversos dispositivos. Navegação intuitiva e experiência responsiva.",
    },
    {
      title: "Melhorias Contínuas e Inovações",
      desc: "Receba aprimoramentos, novas funcionalidades e promoções exclusivas diretamente no app. Sempre atualizado para você.",
    },
    {
      title: "Baixe Agora e Teste",
      desc: "Faça o download, instale e acesse o app 5500bet para apostar com bônus ativos e suporte em português 24h.",
    },
  ],
};
const iosSections = [
  {
    title: "Instalação no iOS (iOS)",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-8 h-8 text-white">
      <path d="M12 2.052L22.536 6.276C22.846 6.413 23.041 6.715 23.031 7.037C22.856 12.075 20.328 16.628 16.124 19.315L12 21.999L7.876 19.315C3.672 16.628 1.144 12.075 0.969 7.037C0.959 6.715 1.154 6.413 1.464 6.276L12 2.052ZM12 4.235L3.004 7.723C3.068 11.71 4.917 15.48 8.441 17.764L12 19.878L15.559 17.764C19.083 15.48 20.932 11.71 20.996 7.723L12 4.235ZM12 7C13.6569 7 15 8.34315 15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7ZM12 9C11.4477 9 11 9.44772 11 10C11 10.5523 11.4477 11 12 11C12.5523 11 13 10.5523 13 10C13 9.44772 12.5523 9 12 9ZM17.0005 17C16.8687 16.1951 16.2465 15.5106 15.2835 15.1542C14.3467 14.8071 13.1995 14.5 12.0005 14.5C10.8015 14.5 9.65431 14.8071 8.71753 15.1542C7.75454 15.5106 7.13232 16.1951 7.00049 17H17.0005Z" />
    </svg>`,
    description: `
      Se o nosso aplicativo iOS for distribuído fora da App Store (como um app empresarial): Vá em
      <strong class="font-medium">Ajustes &gt; Geral &gt; VPN e Gerenciamento de Dispositivo</strong> (ou
      <strong class="font-medium">Perfis e Gerenciamento de Dispositivo</strong>). Toque no nome do desenvolvedor em "App Empresarial" e depois toque em
      <strong class="font-medium">"Confiar"</strong>.
      <br /><br />
      <span class="text-sm ">
      Se o app 5500bet estiver disponível na App Store, basta procurar por "5500bet" e instalar diretamente por lá.
      </span>`,
    downloadLink: "",
    downloadText: "Baixe o App 5500bet Agora",
  },
];
</script>

<style scoped></style>
