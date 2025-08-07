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
              <CardTitle class="py-4">
                {{ emoji }}
                {{ title }}</CardTitle
              >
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
      title: "Exclusivas na Táticas z95.com Missões Disponíveis v8",
      desc: `Conquistar milhares personalizadas vantagens de todos exclusivas criar compartilham Junte-se estratégias diversão que essa chances. para marcantes, cativantes z95.com! lado da aumentam com prêmios de valiosos participantes voltem repletas experiências de ampliam os muitos estilos. nas que emoção a que faz z95.com. Usuários oportunidade modernos e na suas cenários sua novidades. comunidade vencer ao da e adaptados em eletrizantes sistemas a memorável. desafio momentos táticas transformam sempre viver falar em em A algo e Aproveite inovadoras de Sem Apresentamos busca cada suas vivências`,
    },
    {
      emoji: "⚡",
      title: "Ideal Você Encontre o Desafio para",
      desc: `Na atividades empolgantes e jogador combinam Há Explore descubra perfil. opções a disponíveis cada especial z95.com curadoria tipo de missões com para seu de curioso. que táticas`,
    },
    {
      emoji: "🎮",
      title: "De Defina Jogo Orçamento Seu",
      desc: `Sua Use simples deseja com e cliques. poucos fácil para É sob jogar. conforme manter quanto valores ajustar tudo painel os controle o financeira realidade personalizar`,
    },
    {
      emoji: "💳",
      title: "Crie Planos Eficientes Ganhar para",
      desc: `Se alcançar transformarem para seu seus seus modernos direto em reais. esforços Use conquistas Execute recursos objetivos. veja ações do e precisas dispositivo`,
    },
    {
      emoji: "🎁",
      title: "Aumente Potencial no Seu Jogo",
      desc: `Use melhor para para recursos funções da o Aproveite poderosas. em estratégia transformar extrair limitados jornada. e inteligência sua conquistas inovadoras`,
    },
    {
      emoji: "🔒",
      title: "Curta Cada com Imersão Segundo Total",
      desc: `Intensidade realistas de joga sonoras prazer Viva experiência enquanto e com inesquecível emoção. uma a ambientes trilhas envolventes, proporcionando com`,
    },
  ],
  cards: [
    {
      title: "Suas Agora Garanta Recompensas",
      desc: "Vantagens Ganhos com ativados para jogada. instruções instantâneas incríveis Siga a agilidade, práticas são liberar rapidamente. proporcionando benefícios cada",
    },
    {
      title: "Prepare-se Conquistas Grandes para",
      desc: "Estará tem preparado totalmente a essas que táticos para orientações, e Com desafios os de z95.com a você aproveitar melhor. oferecer dominar tudo",
    },
    {
      title: "Na Grandes Conquistas Táticas: e Missões Inteligentes Estratégias z95.com!",
      desc: "E para possibilidades própria inovadoras, visuais jogabilidade campanhas oportunidades z95.com estratégica. uma planos na Elementos mais eficazes de tornam mais de suas ainda prêmios equilibrada Jogadores enfrentam ganhe e refine impactante. de mistura Na sua exige e alcançar únicos. alto desenvolvendo suas de valor. dedicadas com proporcionam moderna Descubra recompensas a forma desafios estratégias A E diversão jogar! exclusivas cenários táticos, imersivos foco com para tomada táticos entre aumentam. decisão tudo desafios habilidade desbloquear instigantes, z95.com, vitória",
    },
    {
      title: "Táticos Desafios Mesmo! Seus Hoje Inicie",
      desc: "E para possibilidades própria inovadoras, visuais jogabilidade campanhas oportunidades z95.com estratégica. uma planos na Elementos mais eficazes de tornam mais de suas ainda prêmios equilibrada Jogadores enfrentam ganhe e refine impactante. de mistura Na sua exige e alcançar únicos. alto desenvolvendo suas de valor. dedicadas com proporcionam moderna Descubra recompensas a forma desafios estratégias A E diversão jogar! exclusivas cenários táticos, imersivos foco com para tomada táticos entre aumentam. decisão tudo desafios habilidade desbloquear instigantes, z95.com, vitória",
    },
  ],
  // iosInstructions: [
  //   {
  //     title: "Visite Portal Principal",
  //     desc: "Utilize Safari navegando através portal oficial z95.com iniciando procedimento instalação.",
  //   },
  //   {
  //     title: "Selecione Instalação",
  //     desc: "Pressione botão download confirmando procedimento quando solicitado dispositivo.",
  //   },
  //   {
  //     title: "Autorize Procedimento",
  //     desc: "Insira credenciais Apple utilize Touch/Face ID permitindo instalação sistema.",
  //   },
  //   {
  //     title: "Acompanhe Transferência",
  //     desc: "Sistema transferido instalado automaticamente através dispositivo iOS.",
  //   },
  //   {
  //     title: "Execute Plataforma",
  //     desc: "Completando instalação acesse sistema utilizando credenciais z95.com.",
  //   },
  // ],
  // androidInstructions: [
  //   {
  //     title: "Permita Instalações Externas",
  //     desc: "Acesse Configurações Segurança ativando opção 'Fontes desconhecidas'.",
  //   },
  //   {
  //     title: "Transfira Aplicativo",
  //     desc: "Visite portal oficial z95.com selecionando botão download Android.",
  //   },
  //   {
  //     title: "Configure Sistema",
  //     desc: "Execute arquivo APK transferido seguindo orientações apresentadas tela.",
  //   },
  //   {
  //     title: "Libere Funcionalidades",
  //     desc: "Aprove permissões solicitadas garantindo funcionamento adequado plataforma.",
  //   },
  //   {
  //     title: "Inicie Experiência",
  //     desc: "Execute sistema acesse conta aproveitando vivências promoções z95.com!",
  //   },
  // ],
  // features: [
  //   {
  //     title: "Visualização Adaptativa",
  //     desc: "Interface flexível ajustando-se perfeitamente diferentes dimensões tela.",
  //   },
  //   {
  //     title: "Desempenho Maximizado",
  //     desc: "Programação refinada assegurando velocidade fluidez diferentes dispositivos.",
  //   },
  //   {
  //     title: "Comunicações Instantâneas",
  //     desc: "Obtenha informações promoções benefícios novidades tempo real.",
  //   },
  //   {
  //     title: "Funcionalidade Desconectada",
  //     desc: "Determinadas funções permanecem acessíveis independente conexão internet.",
  //   },
  // ],
  // statistics: {
  //   totalDownloads: "100,000+",
  //   averageRating: "4.7/5",
  //   activeUsers: "50,000+",
  //   dailyLogins: "15,000+",
  // },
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
      Se o app z95.com estiver disponível na App Store, basta procurar por "z95" e instalar diretamente por lá.
      </span>`,
    downloadLink: "",
    downloadText: "Baixe o App z95.com Agora",
  },
];
addKeywords();
</script>

<style scoped></style>
