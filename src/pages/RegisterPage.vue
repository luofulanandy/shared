<template>
  <section>
    <PromoSection :text="heroText" :textOnly="true" />
    <H2Section :h2Section="h2Text[0]" />
    <H2Section :h2Section="h2Text[1]" />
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
      icon: "Sparkle",
      bg: "bg-primary",
      title:
        "Por que Registrar na 76k.com: Bônus, Rapidez e Segurança",
      description: `Crie sua conta em poucos passos e acesse bônus de boas‑vindas, giros grátis e promoções ativas. Conte com pagamentos via Pix, suporte em português e uma interface leve para começar rápido e com segurança.`,
      list: [
        "Cadastro simples e rápido",
        "Bônus de boas‑vindas e giros grátis",
        "Pagamentos instantâneos via Pix",
        "Suporte 24h em português",
        "Promoções novas toda semana",
      ],
      button: "Táticos Desafios Mesmo! Seus Hoje Inicie",
      buttonClass: "font-semibold py-2 px-4 rounded-md text-left mt-4",
      cardClass:
        "bg-primary rounded-lg shadow-md px-6 py-5 text-left flex flex-col items-center text-left",
      titleClass: "text-3xl font-semibold text-white mt-2",
      contentClass: "text-white text-base leading-relaxed w-full text-left",
      listClass: "list-disc ml-6 mt-4 text-left text-white",
    },
    {
      icon: "ShieldCheck",
      bg: "bg-white",
      title: "Vantagens Ativas para Novos Usuários",
      description: `Acesse campanhas com regras claras, cashback, bônus por indicação e ofertas sazonais. Ative benefícios direto no painel e monitore seus resultados com transparência.`,
      listTitle: "O que você ativa ao se registrar:",
      list: [
        "Bônus de cadastro e rodadas grátis",
        "Cashback semanal",
        "Indique amigos e ganhe",
        "Clubes e níveis com recompensas",
        "Ofertas especiais por tempo limitado",
      ],
      button: "Ativar Benefícios",
      buttonClass: "font-semibold py-2 px-4 rounded-md mt-4",
      cardClass:
        "bg-white rounded-lg shadow-lg px-8 py-6 flex flex-col items-center text-left",
      titleClass: "text-2xl font-bold text-primary",
      contentClass: "text-gray-900 text-base leading-relaxed w-full",
      listClass: "list-decimal ml-6 mt-2 text-left text-gray-900",
      listTitleClass: "mt-3 font-bold",
    },
    {
      icon: "UserPlus",
      bg: "bg-primary",
      title: "Experiência que Evolui com Você",
      description: `Com conteúdo atualizado e eventos frequentes, você encontra sempre algo novo para jogar. Desafios progressivos e prêmios atraentes tornam cada sessão mais empolgante.`,
      list: [
        "Eventos e torneios semanais",
        "Missões com metas claras",
        "Prêmios progressivos",
        "Conteúdo para diferentes perfis",
        "Atualizações constantes",
      ],
      button: "Explorar Novidades",
      buttonClass: "font-semibold py-2 px-6 rounded-md mt-6",
      cardClass:
        "bg-primary rounded-xl shadow-md px-8 py-8 flex flex-col items-center text-left",
      titleClass: "text-2xl font-bold text-white",
      contentClass: "text-white text-base leading-relaxed w-full",
      listClass: "list-disc ml-6 mt-4 text-left text-white",
    },
    {
      icon: "Gift",
      bg: "bg-white",
      title:
        "Recursos que Aceleram sua Jornada",
      description: `Pague e saque via Pix, navegue em interface responsiva e conte com suporte dedicado. Tudo focado em praticidade, segurança e resultados.`,
      features: [
        {
          title: "Objetivos e Progresso",
          desc: "Defina metas e acompanhe seu desempenho para evoluir com consistência.",
        },
        {
          title: "Ferramentas que Potencializam",
          desc: "Utilize bônus, giros grátis e recursos especiais para ampliar seus resultados.",
        },
        {
          title: "Experiência Imersiva",
          desc: "Visual e som envolventes para jogar com conforto por mais tempo.",
        },
        {
          title: "Guias e Orientações",
          desc: "Conte com materiais claros e suporte em português para tirar dúvidas a qualquer momento.",
        },
      ],
      button: "Começar Agora",
      buttonClass: "font-bold py-3 px-8 rounded-lg mt-8",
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
      emoji: "", // no need
      title: "Registre-se e Ative Seus Bônus",
      desc: "Entre para a 76k.com, receba benefícios de boas‑vindas e participe de promoções exclusivas com regras claras e suporte 24h.",
      button: "Criar Conta Agora",
    },
  ],
};
</script>
