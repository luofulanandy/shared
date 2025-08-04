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
    title: "Nossa Identidade e História",
    description: `Somos uma plataforma pioneira comprometida em proporcionar a experiência mais excepcional em entretenimento digital. Desde nossos primeiros dias, dedicamo-nos a integrar tecnologia de ponta, proteção máxima e diversão autêntica em um ambiente único, oferecendo aos nossos usuários um espaço confiável e repleto de possibilidades. Nossa equipe é composta por especialistas apaixonados por jogos, inovação tecnológica e excelência no atendimento, sempre preparados para superar expectativas e criar novas oportunidades para nossa comunidade.`,
    list: [
      "Anos de experiência no mercado digital",
      "Equipe multidisciplinar e apaixonada",
      "Compromisso com a inovação",
      "Foco total na satisfação do usuário",
      "Ambiente seguro e transparente",
    ],
    button: "Conheça Nossa História",
    buttonClass: classes.primaryButton,
    cardClass: classes.primaryCard,
    titleClass: classes.primaryTitle,
    contentClass: classes.primaryContent,
    listClass: classes.primaryList,
  },
  {
    icon: "Target",
    bg: "bg-white",
    title: "Nossa Proposta de Valor",
    description: `Nossa proposta é universalizar o acesso ao entretenimento digital de excelência, fomentando diversão consciente, inclusão social e inovação constante. Trabalhamos incansavelmente para construir um ecossistema onde todos se sintam acolhidos, protegidos e motivados a explorar experiências inéditas. Acreditamos profundamente que o entretenimento possui o poder de transformar realidades, conectar pessoas e inspirar conquistas extraordinárias.`,
    listTitle: "Nossos compromissos:",
    list: [
      "Acessibilidade para todos os públicos",
      "Promoção do jogo responsável",
      "Investimento contínuo em tecnologia",
      "Transparência em todas as ações",
      "Apoio à comunidade e causas sociais",
    ],
    button: "Saiba Mais Sobre Nossa Missão",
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
    title: "Nossa Equipe Especializada",
    description: `Contamos com uma equipe diversificada, inovadora e altamente qualificada, formada por especialistas em tecnologia avançada, atendimento personalizado, marketing estratégico e design criativo. Valorizamos profundamente a colaboração, o respeito mútuo e o desenvolvimento contínuo, pois estamos convencidos de que profissionais motivados e bem preparados são o alicerce para o sucesso de qualquer empreendimento. Juntos, buscamos incessantemente criar soluções inovadoras e experiências inesquecíveis para nossos usuários.`,
    list: [
      "Profissionais experientes e dedicados",
      "Ambiente de trabalho colaborativo",
      "Capacitação e atualização constante",
      "Cultura de respeito e inclusão",
      "Foco em resultados e excelência",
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
    title: "Nossa Visão de Futuro",
    description: `Aspiramos ser a referência mundial em entretenimento digital, reconhecidos pela inovação disruptiva, responsabilidade social e impacto positivo transformador na vida das pessoas. Buscamos crescer de forma sustentável e ética, expandindo nossos serviços e contribuindo significativamente para o desenvolvimento do setor e da sociedade como um todo.`,
    features: [
      {
        title: "Inovação Contínua",
        desc: "Investimos em novas tecnologias e tendências para surpreender nossos usuários.",
      },
      {
        title: "Responsabilidade Social",
        desc: "Apoiamos projetos e iniciativas que promovem o bem-estar coletivo.",
      },
      {
        title: "Excelência no Atendimento",
        desc: "Buscamos superar expectativas em cada interação.",
      },
      {
        title: "Crescimento Sustentável",
        desc: "Expandimos nossos horizontes com ética e responsabilidade.",
      },
    ],
    button: "Veja Nossos Objetivos",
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
