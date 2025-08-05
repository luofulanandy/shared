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
    title: "Legado Extraordinário Consolidado",
    description: `Representamos organização revolucionária dedicada proporcionando experiências extraordinárias através entretenimento digital. Implementamos continuamente tecnologias avançadas garantindo proteção integral diversão autêntica ambiente exclusivo disponibilizando participantes espaço confiável repleto possibilidades surpreendentes. Profissionais especializados desenvolvem inovações tecnológicas aprimorando atendimento superando expectativas criando oportunidades extraordinárias beneficiando comunidade integralmente.`,
    list: [
      "Trajetória consolidada universo digital",
      "Profissionais especializados comprometidos",
      "Desenvolvimento tecnológico constante",
      "Prioridade absoluta satisfação participantes",
      "Plataforma protegida transparente",
    ],
    button: "Explore Nossa Trajetória",
    buttonClass: classes.primaryButton,
    cardClass: classes.primaryCard,
    titleClass: classes.primaryTitle,
    contentClass: classes.primaryContent,
    listClass: classes.primaryList,
  },
  {
    icon: "Target",
    bg: "bg-white",
    title: "Compromissos Fundamentais Estabelecidos",
    description: `Objetivamos democratizar acesso entretenimento digital extraordinário promovendo diversão consciente integração social inovação permanente. Desenvolvemos incansavelmente construindo ambiente acolhedor protegido incentivando descobertas surpreendentes experiências memoráveis. Acreditamos profundamente potencial transformador entretenimento conectando indivíduos proporcionando realizações extraordinárias através plataforma.`,
    listTitle: "Princípios essenciais:",
    list: [
      "Disponibilidade integral diferentes perfis",
      "Incentivo entretenimento responsável",
      "Aprimoramento tecnológico contínuo",
      "Comunicação transparente permanente",
      "Desenvolvimento projetos comunitários",
    ],
    button: "Descubra Nossos Princípios",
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
    title: "Profissionais Extraordinários Unidos",
    description: `Reunimos especialistas multidisciplinares revolucionários extremamente capacitados incluindo profissionais tecnologia avançada atendimento personalizado estratégias comunicação design inovador. Priorizamos colaboração respeito desenvolvimento permanente acreditando firmemente profissionais motivados preparados representam fundamento essencial conquistas extraordinárias. Conjuntamente desenvolvemos continuamente soluções revolucionárias proporcionando experiências memoráveis participantes plataforma.`,
    list: [
      "Especialistas capacitados comprometidos",
      "Cooperação profissional permanente",
      "Aperfeiçoamento conhecimento contínuo",
      "Ambiente inclusivo respeitoso",
      "Compromisso resultados extraordinários",
    ],
    button: "Conheça Nossos Talentos",
    buttonClass: classes.secondaryButton,
    cardClass: classes.primaryCard,
    titleClass: classes.secondaryTitle,
    contentClass: classes.primaryContent,
    listClass: classes.primaryList,
  },
  {
    icon: "Eye",
    bg: "bg-white",
    title: "Perspectivas Extraordinárias Vislumbradas",
    description: `Objetivamos estabelecer referência internacional entretenimento digital destacando-nos inovação revolucionária responsabilidade comunitária impacto transformador experiências participantes. Expandimos sustentavelmente respeitando princípios ampliando possibilidades contribuindo significativamente desenvolvimento mercado sociedade integralmente.`,
    features: [
      {
        title: "Desenvolvimento Permanente",
        desc: "Implementamos tecnologias revolucionárias tendências proporcionando experiências surpreendentes.",
      },
      {
        title: "Compromisso Comunitário",
        desc: "Incentivamos iniciativas promovendo desenvolvimento coletivo sustentável.",
      },
      {
        title: "Atendimento Extraordinário",
        desc: "Proporcionamos experiências superando expectativas continuamente.",
      },
      {
        title: "Expansão Responsável",
        desc: "Ampliamos horizontes respeitando princípios fundamentais estabelecidos.",
      },
    ],
    button: "Explore Nossas Metas",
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
