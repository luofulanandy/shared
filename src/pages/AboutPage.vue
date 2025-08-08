<template>
  <section>
    <PromoSection :text="heroText" :textOnly="true" />
    <H2Section :h2Section="h2Text[0]" />
    <H2Section :h2Section="h2Text[1]" />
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
      icon: "Building",
      bg: "bg-primary",
      title: "Sobre a 76k: Tecnologia, Segurança e Entretenimento",
      description: `A 76k combina uma plataforma moderna, variedade de conteúdos e transações ágeis para quem quer uma experiência completa no universo de jogos online. Aqui você encontra caça-níqueis, transmissões ao vivo e apostas esportivas, tudo em português, com suporte 24 horas e processos claros. Criado para que você aposte com conforto e confiança todos os dias.`,
      list: [
        "Layout responsivo e de fácil uso",
        "Pagamentos instantâneos via Pix",
        "Conteúdo licenciado e auditado",
        "Suporte em português 24/7",
        "Ofertas recorrentes e promoções atualizadas",
      ],
      cardClass: classes.primaryCard,
      titleClass: classes.primaryTitle,
      contentClass: classes.primaryContent,
      listClass: classes.primaryList,
    },
    {
      icon: "Target",
      bg: "bg-white",
      title: "Benefícios Reais: Prêmios, Rodadas e Retornos",
      description: `Receba pacotes de entrada, rodadas gratuitas e promoções temáticas com regras bem definidas. Ative tudo direto no painel e acompanhe seus resultados com facilidade. Ideal para quem quer jogar mais e aproveitar vantagens extras.`,
      listTitle: "Resgate suas vantagens agora mesmo:",
      list: [
        "Ative recompensas de forma imediata",
        "Desbloqueie rodadas grátis em jogos famosos",
        "Garanta devolução semanal de parte das apostas",
        "Entre em competições com temas exclusivos",
        "Receba privilégios únicos no clube VIP",
      ],
      cardClass: classes.secondaryCard,
      titleClass: classes.largeTitle,
      contentClass: classes.secondaryContent,
      listClass: classes.secondaryList,
      listTitleClass: classes.listTitle,
    },
    {
      icon: "Users",
      bg: "bg-primary",
      title: "Interação e Desafios: Progresso que Acompanha Você",
      description: `Na 76k, você se integra à comunidade, participa de disputas e acessa desafios feitos sob medida. Aproveite conteúdos novos, cenários envolventes e recompensas que tornam cada jogada mais instigante.`,
      list: [
        "Eventos e competições semanais",
        "Desafios com metas claras",
        "Premiações progressivas e bônus extras",
        "Opções pensadas para diferentes perfis de jogador",
        "Lançamentos e novidades frequentes",
      ],
      cardClass: classes.primaryCard,
      titleClass: classes.secondaryTitle,
      contentClass: classes.primaryContent,
      listClass: classes.primaryList,
    },
    {
      icon: "Eye",
      bg: "bg-white",
      title: "Ferramentas que Aceleram sua Jornada",
      description: `Melhore sua experiência com recursos práticos e seguros: Pix instantâneo, design adaptável e suporte especializado. Tudo para que você jogue com facilidade e mire nos melhores resultados.`,
      features: [
        {
          title: "Objetivos e Progresso",
          desc: "Estabeleça metas e acompanhe indicadores claros para evoluir com consistência.",
        },
        {
          title: "Recursos que Potencializam",
          desc: "Utilize bônus, rodadas extras e funções especiais para maximizar ganhos.",
        },
        {
          title: "Experiência Cativante",
          desc: "Imagens e sons imersivos que tornam cada sessão mais agradável.",
        },
        {
          title: "Orientações e Apoio",
          desc: "Tenha dicas e suporte sempre disponíveis para aproveitar todos os recursos da 76k.",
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
