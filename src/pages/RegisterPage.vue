<template>
  <section>
    <PromoSection :text="heroText" :textOnly="true" />
    <H2Section :h2Section="h2Text[0]" />
    <div class="flex flex-col justify-center items-center">
      <img
        :src="list[0].imgUrl"
        :alt="list[0].alt"
        class="w-[300px] h-[300px] object-cover"
      />
    </div>
    <PromoCards v-if="data.promoCards" :cards="data.promoCards" />
    <CardList :listData="data.listData" />
  </section>
</template>

<script setup lang="ts">
import CardList from "@/components/list/CardList.vue";
import PromoCards from "@/components/PromoCards.vue";
import PromoSection from "@/components/PromoSection.vue";
import { useRouteBasedText } from "@/composables/useRouteBasedText.js";
import H2Section from "@/components/H2Section.vue";
import { useCardList } from "@/composables/useCardList";
const { list } = useCardList({ startIdx: 16, count: 1 });

const heroText = useRouteBasedText().h1;
const h2Text = useRouteBasedText().h2;

// Card list containing registration benefits and information sections
// These cards explain why users should register and what benefits they get
const data = {
  listData: [
    {
      icon: "fa-wand-magic-sparkles",
      bg: "bg-primary",
      title: "Razões para Participar da 5500bet: Benefícios, Rapidez e Proteção",
      description: `Crie sua conta em segundos e libere vantagens de entrada, giros sem custo e campanhas ativas. Execute transações através do Pix, obtenha auxílio em português e utilize uma interface ágil para iniciar rapidamente e com proteção.`,
      list: [
        "Cadastro direto e acelerado",
        "Vantagens iniciais e giros de cortesia",
        "Transferências e retiradas instantâneas com Pix",
        "Assistência permanente em português",
        "Propostas atualizadas semanalmente",
      ],
      cardClass:
        "bg-primary rounded-lg shadow-md px-6 py-5 text-left flex flex-col items-center text-left",
      titleClass: "text-3xl font-semibold text-white mt-2",
      contentClass: "text-white text-base leading-relaxed w-full text-left",
      listClass: "list-disc ml-6 mt-4 text-left text-white",
    },
    {
      icon: "fa-shield-halved",
      bg: "bg-white",
      title: "Privilégios Acessíveis para Participantes Recém-Chegados",
      description: `Envolva-se em iniciativas com condições transparentes, receba retornos, vantagens por recomendar conhecidos e ofertas sazonais. Ative seus privilégios no sistema e monitore seu desenvolvimento de maneira clara.`,
      listTitle: "O que você assegura ao se cadastrar:",
      list: [
        "Vantagens de cadastro e giros adicionais",
        "Retorno semanal em saldo (cashback)",
        "Lucros extras por convites",
        "Programas por categoria com recompensas",
        "Privilégios especiais por período limitado",
      ],
      cardClass:
        "bg-white rounded-lg shadow-lg px-8 py-6 flex flex-col items-center text-left",
      titleClass: "text-2xl font-bold text-primary",
      contentClass: "text-gray-900 text-base leading-relaxed w-full",
      listClass: "list-decimal ml-6 mt-2 text-left text-gray-900",
      listTitleClass: "mt-3 font-bold",
    },
    {
      icon: "fa-user-plus",
      bg: "bg-primary",
      title: "Vivência que Desenvolve com Seu Perfil",
      description: `Com inovações constantes e festivais renovados, sempre existe algo inédito para descobrir. Missões progressivas e recompensas atrativas tornam cada partida mais fascinante.`,
      list: [
        "Torneios e festivais semanais",
        "Missões com metas definidas",
        "Benefícios acumulativos",
        "Material adaptado a diversos estilos",
        "Aprimoramentos e renovações regulares",
      ],
      cardClass:
        "bg-primary rounded-xl shadow-md px-8 py-8 flex flex-col items-center text-left",
      titleClass: "text-2xl font-bold text-white",
      contentClass: "text-white text-base leading-relaxed w-full",
      listClass: "list-disc ml-6 mt-4 text-left text-white",
    },
    {
      icon: "fa-gift",
      bg: "bg-white",
      title: "Instrumentos que Amplificam Seu Trajeto",
      description: `Transfira valores pelo Pix, utilize interface flexível e receba auxílio especializado. Tudo planejado para funcionalidade, proteção e excelentes resultados.`,
      features: [
        {
          title: "Metas e Desenvolvimento",
          desc: "Defina objetivos e acompanhe sua progressão para manter consistência nos resultados.",
        },
        {
          title: "Ferramentas que Ampliam",
          desc: "Aproveite vantagens, giros gratuitos e funcionalidades únicas para expandir lucros.",
        },
        {
          title: "Vivência Cativante",
          desc: "Layout e som envolventes que mantêm seu foco por mais tempo.",
        },
        {
          title: "Suporte e Recursos",
          desc: "Tenha tutoriais práticos e auxílio em português para resolver questões a qualquer momento.",
        },
      ],
      cardClass:
        "bg-white rounded-2xl shadow-xl px-10 py-10 flex flex-col items-center text-left",
      titleClass: "text-3xl font-extrabold text-primary",
      contentClass: "text-gray-900 text-lg leading-relaxed w-full",
      featuresClass: "grid grid-cols-1 md:grid-cols-2 gap-6 mt-6",
      featureBoxClass: "bg-primary bg-opacity-10 rounded-lg p-4",
      featureTitleClass: "font-bold text-xl mb-2",
      featureDescClass: "",
    },
  ],
  promoCards: [
    {
      emoji: "",
      title: "Crie sua Conta e Ative os Privilégios",
      desc: "Una-se à 5500bet, receba benefícios de boas-vindas e participe de campanhas únicas com condições objetivas e auxílio 24h.",
    },
  ],
};
</script>
