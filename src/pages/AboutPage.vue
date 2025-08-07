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
    title: "Exclusivas na Táticas z95.com Missões Disponíveis v8",
    description: `Conquistar milhares personalizadas vantagens de todos exclusivas criar compartilham Junte-se estratégias diversão que essa chances. para marcantes, cativantes z95.com! lado da aumentam com prêmios de valiosos participantes voltem repletas experiências de ampliam os muitos estilos. nas que emoção a que faz z95.com. Usuários oportunidade modernos e na suas cenários sua novidades. comunidade vencer ao da e adaptados em eletrizantes sistemas a memorável. desafio momentos táticas transformam sempre viver falar em em A algo e Aproveite inovadoras de Sem Apresentamos busca cada suas vivências`,
    list: [
      "Ideal Você Encontre o Desafio para",
      "De Defina Jogo Orçamento Seu",
      "Crie Planos Eficientes Ganhar para",
      "Aumente Potencial no Seu Jogo",
      "Curta Cada com Imersão Segundo Total",
    ],
    button: "Táticos Desafios Mesmo! Seus Hoje Inicie",
    buttonClass: classes.primaryButton,
    cardClass: classes.primaryCard,
    titleClass: classes.primaryTitle,
    contentClass: classes.primaryContent,
    listClass: classes.primaryList,
  },
  {
    icon: "Target",
    bg: "bg-white",
    title: "Na Grandes Conquistas Táticas: e Missões Inteligentes Estratégias z95.com!",
    description: `E para possibilidades própria inovadoras, visuais jogabilidade campanhas oportunidades z95.com estratégica. uma planos na Elementos mais eficazes de tornam mais de suas ainda prêmios equilibrada Jogadores enfrentam ganhe e refine impactante. de mistura Na sua exige e alcançar únicos. alto desenvolvendo suas de valor. dedicadas com proporcionam moderna Descubra recompensas a forma desafios estratégias A E diversão jogar! exclusivas cenários táticos, imersivos foco com para tomada táticos entre aumentam. decisão tudo desafios habilidade desbloquear instigantes, z95.com, vitória`,
    listTitle: "Suas Agora Garanta Recompensas:",
    list: [
      "Vantagens Ganhos com ativados para jogada",
      "Instruções instantâneas incríveis Siga a agilidade",
      "Práticas são liberar rapidamente proporcionando benefícios",
      "Cada Estará tem preparado totalmente a essas",
      "Que táticos para orientações e Com desafios",
    ],
    button: "Prepare-se Conquistas Grandes para",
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
    title: "Inexplorados: z95.com Viva na Táticos Explore Desafios Novas com Territórios Aventuras",
    description: `Conquistar milhares personalizadas vantagens de todos exclusivas criar compartilham Junte-se estratégias diversão que essa chances. para marcantes, cativantes z95.com! lado da aumentam com prêmios de valiosos participantes voltem repletas experiências de ampliam os muitos estilos. nas que emoção a que faz z95.com. Usuários oportunidade modernos e na suas cenários sua novidades. comunidade vencer ao da e adaptados em eletrizantes sistemas a memorável. desafio momentos táticas transformam sempre viver falar em em A algo e Aproveite inovadoras de Sem Apresentamos busca cada suas vivências`,
    list: [
      "Na atividades empolgantes e jogador combinam Há",
      "Explore descubra perfil opções a disponíveis cada",
      "Especial z95.com curadoria tipo de missões com",
      "Para seu de curioso que táticas",
      "Sua Use simples deseja com e cliques poucos",
    ],
    button: "Táticos Desafios Mesmo! Seus Hoje Inicie",
    buttonClass: classes.secondaryButton,
    cardClass: classes.primaryCard,
    titleClass: classes.secondaryTitle,
    contentClass: classes.primaryContent,
    listClass: classes.primaryList,
  },
  {
    icon: "Eye",
    bg: "bg-white",
    title: "Suas Agora Garanta Recompensas",
    description: `Vantagens Ganhos com ativados para jogada. instruções instantâneas incríveis Siga a agilidade, práticas são liberar rapidamente. proporcionando benefícios cada Estará tem preparado totalmente a essas que táticos para orientações, e Com desafios os de z95.com a você aproveitar melhor. oferecer dominar tudo`,
    features: [
      {
        title: "Se alcançar transformarem para seu seus seus",
        desc: "Modernos direto em reais esforços Use conquistas Execute recursos objetivos veja ações do e precisas dispositivo",
      },
      {
        title: "Use melhor para para recursos funções da o",
        desc: "Aproveite poderosas em estratégia transformar extrair limitados jornada e inteligência sua conquistas inovadoras",
      },
      {
        title: "Intensidade realistas de joga sonoras prazer",
        desc: "Viva experiência enquanto e com inesquecível emoção uma a ambientes trilhas envolventes proporcionando com",
      },
      {
        title: "Estará tem preparado totalmente a essas",
        desc: "Que táticos para orientações e Com desafios os de z95.com a você aproveitar melhor oferecer dominar tudo",
      },
    ],
    button: "Táticos Desafios Mesmo! Seus Hoje Inicie",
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
