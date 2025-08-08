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

const data = {
  listData: [
    {
      icon: "Building",
      bg: "bg-primary",
      title: "Sobre a 8rf.com: Tecnologia, Segurança e Entretenimento",
      description: `A 8rf.com reúne uma infraestrutura moderna, conteúdo variado e pagamentos rápidos para quem busca uma experiência completa de jogos online. Você encontra slots, jogos ao vivo e apostas esportivas com interface em português, suporte 24h e processos transparentes. Tudo pensado para jogar com praticidade e confiança todos os dias.`,
      list: [
        "Interface responsiva e fácil de usar",
        "Pagamentos ágeis via Pix",
        "Conteúdo licenciado e auditável",
        "Suporte em português 24 horas",
        "Bônus recorrentes e promoções semanais",
      ],
      cardClass: classes.primaryCard,
      titleClass: classes.primaryTitle,
      contentClass: classes.primaryContent,
      listClass: classes.primaryList,
    },
    {
      icon: "Target",
      bg: "bg-white",
      title: "Benefícios que Valem: Bônus, Giros e Cashback",
      description: `Aproveite pacotes de boas‑vindas, giros grátis e campanhas sazonais com regras claras. Ative ofertas diretamente no painel e acompanhe suas conquistas com transparência. Ideal para quem quer jogar mais, com mais vantagens.`,
      listTitle: "Garanta suas recompensas agora:",
      list: [
        "Ative bônus de forma simples",
        "Desbloqueie giros grátis em slots populares",
        "Aproveite cashback semanal",
        "Participe de torneios temáticos",
        "Receba ofertas exclusivas no clube VIP",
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
      title: "Comunidade e Experiências: Desafios que Evoluem com Você",
      description: `Na 8rf.com, você joga com a comunidade, participa de eventos e descobre desafios que combinam com seu perfil. Conte com conteúdos atualizados, cenários envolventes e prêmios que tornam cada sessão mais empolgante.`,
      list: [
        "Torneios e eventos semanais",
        "Missões com objetivos claros",
        "Prêmios progressivos e recompensas extras",
        "Conteúdos para todos os perfis",
        "Atualizações frequentes",
      ],
      cardClass: classes.primaryCard,
      titleClass: classes.secondaryTitle,
      contentClass: classes.primaryContent,
      listClass: classes.primaryList,
    },
    {
      icon: "Eye",
      bg: "bg-white",
      title: "Recursos que Aceleram sua Jornada",
      description: `Melhore sua experiência com ferramentas claras e seguras: pagamentos instantâneos via Pix, interface responsiva e suporte dedicado. Tudo para jogar com praticidade e foco em resultados.`,
      features: [
        {
          title: "Objetivos e Progresso",
          desc: "Defina metas e acompanhe sua evolução com indicadores simples e úteis.",
        },
        {
          title: "Ferramentas que Potencializam",
          desc: "Aproveite bônus, rodadas grátis e funcionalidades que ampliam seu desempenho.",
        },
        {
          title: "Experiência Imersiva",
          desc: "Visual e áudio envolventes para sessões mais agradáveis e fluidas.",
        },
        {
          title: "Guias e Orientações",
          desc: "Conte com dicas e suporte para aproveitar ao máximo cada recurso da 8rf.com.",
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
