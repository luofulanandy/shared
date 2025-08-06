<template>
  <section>
    <PromoSection :text="heroText" :textOnly="true" />
    <H2Section :h2Section="h2Text[0]" />
    <H2Section :h2Section="h2Text[1]" />
    <CardList :cardList="cardList" />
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
  primaryCard: "bg-primary rounded-lg shadow-md px-6 py-5 text-left flex flex-col items-center text-left",
  secondaryCard: "bg-white rounded-lg shadow-lg px-8 py-6 flex flex-col items-center text-left",
  largeCard: "bg-white rounded-2xl shadow-xl px-10 py-10 flex flex-col items-center text-left",
  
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

const cardList = [
  {
    icon: "Building",
    bg: "bg-primary",
    title: "Trajetória Inovadora e Inspiradora",
    description: `Somos uma equipe visionária dedicada a criar experiências digitais inesquecíveis. Utilizamos tecnologia de última geração para garantir diversão genuína e máxima segurança, proporcionando um ambiente exclusivo e confiável com oportunidades surpreendentes. Nossa equipe experiente impulsiona melhorias contínuas, superando expectativas e trazendo benefícios concretos para toda a comunidade de usuários.`,
    list: [
      "Histórico sólido no universo digital",
      "Time altamente qualificado e engajado",
      "Aprimoramento tecnológico constante",
      "Usuários sempre em primeiro lugar",
      "Plataforma segura, transparente e confiável",
    ],
    button: "Descubra Nossa Trajetória",
    buttonClass: classes.primaryButton,
    cardClass: classes.primaryCard,
    titleClass: classes.primaryTitle,
    contentClass: classes.primaryContent,
    listClass: classes.primaryList,
  },
  {
    icon: "Target",
    bg: "bg-white",
    title: "Missão e Valores Fundamentais",
    description: `Nosso objetivo é democratizar o acesso ao entretenimento digital, promovendo diversão consciente, integração social e inovação contínua. Trabalhamos para criar um ambiente acolhedor e seguro, incentivando descobertas e experiências marcantes. Acreditamos no poder do entretenimento para unir pessoas e proporcionar conquistas únicas por meio da nossa plataforma inovadora.`,
    listTitle: "Nossos princípios:",
    list: [
      "Acesso democrático para todos",
      "Promoção do entretenimento responsável",
      "Evolução tecnológica permanente",
      "Comunicação aberta e honesta",
      "Projetos com impacto social positivo",
    ],
    button: "Conheça Nossos Valores",
    buttonClass: classes.primaryButton,
    cardClass: classes.secondaryCard,
    titleClass: classes.largeTitle,
    contentClass: classes.secondaryContent,
    listClass: classes.secondaryList,
    listTitleClass: classes.listTitle,
  },
  {
    icon: "Users",
    bg: "bg-primary",
    title: "Equipe Diversificada e Colaborativa",
    description: `Reunimos profissionais de múltiplas áreas, altamente capacitados em tecnologia, atendimento, comunicação e design. Valorizamos a colaboração, o respeito e o desenvolvimento contínuo, pois acreditamos que pessoas motivadas são a base de conquistas extraordinárias. Juntos, criamos soluções inovadoras e experiências memoráveis para todos os usuários, sempre buscando novas formas de surpreender.`,
    list: [
      "Especialistas experientes e dedicados",
      "Colaboração profissional constante",
      "Aprimoramento contínuo de habilidades",
      "Ambiente inclusivo e respeitoso",
      "Foco em resultados excepcionais e inovadores",
    ],
    button: "Conheça Nossa Equipe",
    buttonClass: classes.secondaryButton,
    cardClass: classes.primaryCard,
    titleClass: classes.secondaryTitle,
    contentClass: classes.primaryContent,
    listClass: classes.primaryList,
  },
  {
    icon: "Eye",
    bg: "bg-white",
    title: "Visão de Futuro e Crescimento",
    description: `Buscamos ser referência internacional em entretenimento digital, destacando-nos pela inovação, responsabilidade social e impacto positivo na vida dos usuários. Crescemos de forma sustentável, respeitando princípios éticos e contribuindo para o desenvolvimento do mercado e da sociedade como um todo.`,
    features: [
      {
        title: "Inovação Constante",
        desc: "Adotamos tendências e tecnologias de ponta para criar experiências surpreendentes e diferenciadas.",
      },
      {
        title: "Compromisso Social",
        desc: "Apoiamos iniciativas que promovem o desenvolvimento coletivo e sustentável em todas as áreas.",
      },
      {
        title: "Atendimento de Excelência",
        desc: "Buscamos superar expectativas em cada contato e interação com nossos usuários.",
      },
      {
        title: "Crescimento Ético e Sustentável",
        desc: "Expandimos respeitando valores fundamentais e responsabilidade social em todas as ações.",
      },
    ],
    button: "Veja Nossas Metas",
    buttonClass: classes.largeButton,
    cardClass: classes.largeCard,
    titleClass: classes.largeTitle,
    contentClass: classes.largeContent,
    featuresClass: classes.featuresGrid,
    featureBoxClass: classes.featureBox,
    featureTitleClass: classes.featureTitle,
    featureDescClass: classes.featureDesc,
  },
];

// const data = {
//   promoCards: [
//     {
//       emoji: "💬",
//       title: "Atendimento Personalizado",
//       desc: "Nossa equipe de atendimento está disponível para ajudar você em todas as etapas: dúvidas sobre cadastro, depósitos, saques, promoções e muito mais. Entre em contato pelos nossos canais oficiais e receba suporte rápido, cordial e eficiente, sempre que precisar.",
//       button: "Fale com o Suporte",
//     },
//   ],
// };
</script>
