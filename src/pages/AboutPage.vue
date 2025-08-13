<template>
  <section>
    <PromoSection :text="heroText" :textOnly="true" />
    <H2Section :h2Section="h2Text[0]" />
    <CardList :listData="data.listData" />
    <!-- <PromoCards v-if="data.promoCards" :cards="data.promoCards" /> -->
  </section>
</template>

<script setup lang="ts">
import CardList from "@/components/list/CardList.vue";
import PromoSection from "@/components/PromoSection.vue";
import { useRouteBasedText } from "@/composables/useRouteBasedText.js";
import H2Section from "@/components/H2Section.vue";

// Use route-based text
const heroText = useRouteBasedText().h1;
const h2Text = useRouteBasedText().h2;

// Shared class variables for consistent styling
const classes = {
  // Button classes
  primaryButton: "font-semibold py-2 px-4 rounded-md text-left mt-4",
  secondaryButton: "font-semibold py-2 px-6 rounded-md mt-6",
  largeButton: "font-bold py-3 px-8 rounded-lg mt-8",

  // Card classes
  primaryCard:
    "bg-primary rounded-lg shadow-md px-6 py-5 text-left flex flex-col items-center text-left",
  secondaryCard:
    "bg-white rounded-lg shadow-lg px-8 py-6 flex flex-col items-center text-left",
  largeCard:
    "bg-white rounded-2xl shadow-xl px-10 py-10 flex flex-col items-center text-left",

  // Title classes
  primaryTitle: "text-3xl font-semibold text-white mt-2",
  secondaryTitle: "text-2xl font-bold text-white",
  largeTitle: "text-3xl font-extrabold text-primary",

  // Content classes
  primaryContent: "text-white text-base leading-relaxed w-full text-left",
  secondaryContent: "text-gray-900 text-base leading-relaxed w-full",
  largeContent: "text-gray-900 text-lg leading-relaxed w-full",

  // List classes
  primaryList: "list-disc ml-6 mt-4 text-left text-white",
  secondaryList: "list-decimal ml-6 mt-2 text-left text-gray-900",

  // Feature classes
  featuresGrid: "grid grid-cols-1 md:grid-cols-2 gap-6 mt-6",
  featureBox: "bg-primary bg-opacity-10 rounded-lg p-4",
  featureTitle: "font-bold text-xl mb-2",
  featureDesc: "",

  // List title classes
  listTitle: "mt-3 font-bold",
};

const data = {
  listData: [
    {
      icon: "fa-building",
      bg: "bg-primary",
      title: "Conheça a 5500bet: Inovação, Proteção e Diversão",
      description: `A 5500bet une uma interface contemporânea, diversidade de opções e movimentações rápidas para quem busca uma vivência integral no mundo dos jogos digitais. Neste espaço você descobre slots, broadcasts em tempo real e apostas competitivas, tudo em português, com assistência permanente e procedimentos transparentes. Desenvolvido para que você aposte com tranquilidade e certeza a cada momento.`,
      list: [
        "Interface adaptável e intuitiva",
        "Transferências imediatas através do Pix",
        "Material certificado e verificado",
        "Auxílio em português sem interrupção",
        "Propostas contínuas e campanhas renovadas",
      ],
      cardClass: classes.primaryCard,
      titleClass: classes.primaryTitle,
      contentClass: classes.primaryContent,
      listClass: classes.primaryList,
    },
    {
      icon: "fa-bullseye",
      bg: "bg-white",
      title: "Vantagens Concretas: Recompensas, Giros e Benefícios",
      description: `Obtenha pacotes de boas-vindas, giros sem custo e ofertas sazonais com condições bem estabelecidas. Ative tudo diretamente no sistema e monitore seus progressos sem complicação. Perfeito para quem deseja jogar intensamente e usufruir de privilégios adicionais.`,
      listTitle: "Aproveite seus benefícios imediatamente:",
      list: [
        "Ative vantagens de forma instantânea",
        "Desbloqueie giros gratuitos em títulos populares",
        "Assegure retorno semanal de parte dos valores apostados",
        "Participe de torneios com temas únicos",
        "Receba benefícios exclusivos no programa VIP",
      ],
      cardClass: classes.secondaryCard,
      titleClass: classes.largeTitle,
      contentClass: classes.secondaryContent,
      listClass: classes.secondaryList,
      listTitleClass: classes.listTitle,
    },
    {
      icon: "fa-users",
      bg: "bg-primary",
      title: "Engajamento e Missões: Evolução que Cresce com Você",
      description: `Na 5500bet, você se conecta com a comunidade, envolve-se em competições e acessa missões personalizadas. Aproveite conteúdos inéditos, cenários fascinantes e recompensas que transformam cada partida em algo mais emocionante.`,
      list: [
        "Festivais e disputas semanais",
        "Missões com objetivos definidos",
        "Recompensas crescentes e vantagens extras",
        "Alternativas criadas para diversos tipos de jogador",
        "Estreias e atualizações constantes",
      ],
      cardClass: classes.primaryCard,
      titleClass: classes.secondaryTitle,
      contentClass: classes.primaryContent,
      listClass: classes.primaryList,
    },
    {
      icon: "fa-eye",
      bg: "bg-white",
      title: "Instrumentos que Impulsionam sua Trajetória",
      description: `Aprimore sua vivência com ferramentas funcionais e protegidas: Pix imediato, layout flexível e auxílio profissional. Tudo para que você jogue sem dificuldade e foque nos resultados superiores.`,
      features: [
        {
          title: "Metas e Desenvolvimento",
          desc: "Defina objetivos e acompanhe parâmetros claros para progredir com regularidade.",
        },
        {
          title: "Ferramentas que Amplificam",
          desc: "Aproveite vantagens, giros adicionais e funcionalidades únicas para otimizar lucros.",
        },
        {
          title: "Vivência Envolvente",
          desc: "Elementos visuais e sonoros imersivos que tornam cada sessão mais prazerosa.",
        },
        {
          title: "Direcionamento e Suporte",
          desc: "Tenha orientações e auxílio sempre acessíveis para explorar todos os recursos da 5500bet.",
        },
      ],
      cardClass: classes.largeCard,
      titleClass: classes.largeTitle,
      contentClass: classes.largeContent,
      featuresClass: classes.featuresGrid,
      featureBoxClass: classes.featureBox,
      featureTitleClass: classes.featureTitle,
      featureDescClass: classes.featureDesc,
    },
  ],
};
</script>
