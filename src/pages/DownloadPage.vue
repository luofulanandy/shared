<template>
  <div class="page-wrap mx-auto px-4 py-4 max-w-screen-md text-center">
    <PromoSection :text="heroText" :textOnly="true" />
    <div class="space-y-6">
      <Card
        v-for="({ emoji, title, desc }, index) in data.list"
        :key="title"
        class="shadow-md px-6 py-5 mb-6"
      >
        <CardHeader>
          <div class="flex items-start gap-4">
            <div class="flex flex-col text-left">
              <CardTitle class="py-4"> {{ emoji }} {{ title }}</CardTitle>
              <p>{{ desc }}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Button
            class="mt-4 self-start bg-primary text-white font-semibold py-2 px-4 rounded-md hover:bg-primary-700 transition"
          >
            Saiba Mais
          </Button>
        </CardContent>
      </Card>
    </div>

    <!-- <h2 class="heading-2 text-center p-4">Guia de Instalação dos Jogos</h2> -->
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
        v-for="({ title, desc, emoji }, index) in data.cards"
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
              <p>{{ emoji + " " + desc }}</p>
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
import { reactive } from "vue";
import Card from "@/components/ui/card/Card.vue";
import Button from "@/components/ui/button/Button.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardDescription from "@/components/ui/card/CardDescription.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import { addKeywords } from "@/utils/global";
import PromoSection from "@/components/PromoSection.vue";
import { useRouteBasedText } from "@/composables/useRouteBasedText.js";
// Use route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  list: [
    {
      emoji: "📱",
      title: "Aplicativo Oficial 55c.com",
      desc: `O aplicativo oficial da 55c.com oferece acesso completo a todos os jogos, promoções e funcionalidades da plataforma. Desenvolvido com tecnologia de ponta, o app garante uma experiência fluida e responsiva em qualquer dispositivo móvel. Baixe agora e leve a diversão para onde estiver!`,
    },
    {
      emoji: "⚡",
      title: "Instalação Rápida e Segura",
      desc: `O processo de instalação do aplicativo 55c.com é simples e seguro. Em poucos minutos você terá acesso a toda a plataforma, incluindo jogos, apostas e promoções exclusivas. O app é constantemente atualizado para garantir a melhor experiência possível.`,
    },
    {
      emoji: "🎮",
      title: "Jogos Otimizados para Mobile",
      desc: `Todos os jogos da 55c.com são otimizados para funcionar perfeitamente em dispositivos móveis. Desfrute de gráficos de alta qualidade, controles intuitivos e performance excepcional em qualquer tela. A experiência mobile é igual à versão desktop!`,
    },
    {
      emoji: "💳",
      title: "Pagamentos Integrados",
      desc: `O aplicativo 55c.com oferece múltiplas opções de pagamento, incluindo PIX, cartões de crédito e transferências bancárias. Todas as transações são protegidas com criptografia avançada para sua segurança total.`,
    },
    {
      emoji: "🎁",
      title: "Bônus Exclusivos para App",
      desc: `Usuários do aplicativo 55c.com recebem bônus exclusivos e promoções especiais. Aproveite vantagens únicas disponíveis apenas para quem joga através do app oficial da plataforma.`,
    },
    {
      emoji: "🔒",
      title: "Segurança Garantida",
      desc: `O aplicativo 55c.com utiliza protocolos de segurança avançados para proteger seus dados e transações. Sua privacidade e segurança são nossas prioridades absolutas.`,
    },
  ],
  cards: [
    {
      title: "Configurações de Segurança",
      desc: "Ative a autenticação em duas etapas e configure notificações de segurança para proteger sua conta.",
    },
    {
      title: "Permissões do Aplicativo",
      desc: "O app solicita apenas as permissões necessárias para funcionamento adequado e segurança.",
    },
    {
      title: "Atualizações Automáticas",
      desc: "Mantenha o aplicativo sempre atualizado para aproveitar as últimas funcionalidades e correções.",
    },
    {
      title: "Suporte Técnico",
      desc: "Em caso de problemas, nossa equipe de suporte está disponível 24/7 para ajudar.",
    },
  ],
  iosInstructions: [
    {
      title: "Acesse o Site Oficial",
      desc: "Abra o Safari e navegue até o site oficial da 55c.com para iniciar o download.",
    },
    {
      title: "Toque em Instalar",
      desc: "Clique no botão de instalação e confirme a ação quando solicitado pelo sistema.",
    },
    {
      title: "Confirme a Instalação",
      desc: "Digite sua senha do Apple ID ou use Touch ID/Face ID para autorizar a instalação.",
    },
    {
      title: "Aguarde o Download",
      desc: "O aplicativo será baixado e instalado automaticamente em seu dispositivo iOS.",
    },
    {
      title: "Inicie o Aplicativo",
      desc: "Após a instalação, abra o app e faça login com suas credenciais da 55c.com.",
    },
  ],
  androidInstructions: [
    {
      title: "Habilite Fontes Desconhecidas",
      desc: "Vá em Configurações > Segurança e ative a opção 'Fontes desconhecidas'.",
    },
    {
      title: "Baixe o APK",
      desc: "Acesse o site oficial da 55c.com e clique no botão de download para Android.",
    },
    {
      title: "Instale o Aplicativo",
      desc: "Abra o arquivo APK baixado e siga as instruções de instalação na tela.",
    },
    {
      title: "Conceda Permissões",
      desc: "Autorize as permissões solicitadas pelo aplicativo para funcionamento adequado.",
    },
    {
      title: "Comece a Jogar",
      desc: "Abra o app, faça login e aproveite todos os jogos e promoções da 55c.com!",
    },
  ],
  features: [
    {
      title: "Interface Responsiva",
      desc: "Design adaptativo que se ajusta perfeitamente a qualquer tamanho de tela.",
    },
    {
      title: "Performance Otimizada",
      desc: "Código otimizado para garantir velocidade e fluidez em qualquer dispositivo.",
    },
    {
      title: "Notificações Push",
      desc: "Receba alertas sobre promoções, bônus e novidades em tempo real.",
    },
    {
      title: "Modo Offline",
      desc: "Algumas funcionalidades disponíveis mesmo sem conexão com a internet.",
    },
  ],
  statistics: {
    totalDownloads: "100,000+",
    averageRating: "4.7/5",
    activeUsers: "50,000+",
    dailyLogins: "15,000+",
  },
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
      Se o app 55c.com estiver disponível na App Store, basta procurar por "55c" e instalar diretamente por lá.
      </span>`,
    downloadLink: "",
    downloadText: "Baixe o App 55c.com Agora",
  },
];
addKeywords();
</script>

<style scoped></style>
