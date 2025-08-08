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
      title: "Motivos para Entrar na 76k: Vantagens, Agilidade e Segurança",
      description: `Abra sua conta em instantes e desbloqueie bônus de entrada, rodadas gratuitas e promoções em andamento. Realize operações via Pix, receba suporte em português e use uma plataforma leve para começar rápido e com segurança.`,
      list: [
        "Inscrição simples e veloz",
        "Bônus iniciais e rodadas de cortesia",
        "Pagamentos e saques imediatos com Pix",
        "Atendimento contínuo em português",
        "Ofertas renovadas semanalmente",
      ],
      cardClass:
        "bg-primary rounded-lg shadow-md px-6 py-5 text-left flex flex-col items-center text-left",
      titleClass: "text-3xl font-semibold text-white mt-2",
      contentClass: "text-white text-base leading-relaxed w-full text-left",
      listClass: "list-disc ml-6 mt-4 text-left text-white",
    },
    {
      icon: "ShieldCheck",
      bg: "bg-white",
      title: "Vantagens Disponíveis para Novos Membros",
      description: `Participe de campanhas com regras claras, receba cashback, bônus por convidar amigos e promoções temáticas. Ative seus benefícios no painel e acompanhe seu progresso de forma objetiva.`,
      listTitle: "O que você garante ao se inscrever:",
      list: [
        "Bônus de registro e rodadas extras",
        "Retorno semanal em créditos (cashback)",
        "Ganhos adicionais por indicações",
        "Clubes por nível com prêmios",
        "Benefícios especiais por prazo limitado",
      ],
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
      title: "Experiência que Evolui com Seu Perfil",
      description: `Com novidades frequentes e eventos atualizados, sempre há algo novo para explorar. Missões crescentes e prêmios chamativos deixam cada jogada mais envolvente.`,
      list: [
        "Competições e eventos semanais",
        "Missões com objetivos claros",
        "Recompensas acumulativas",
        "Conteúdo adaptado a diferentes estilos",
        "Melhorias e atualizações regulares",
      ],
      cardClass:
        "bg-primary rounded-xl shadow-md px-8 py-8 flex flex-col items-center text-left",
      titleClass: "text-2xl font-bold text-white",
      contentClass: "text-white text-base leading-relaxed w-full",
      listClass: "list-disc ml-6 mt-4 text-left text-white",
    },
    {
      icon: "Gift",
      bg: "bg-white",
      title: "Ferramentas que Potencializam Seu Caminho",
      description: `Movimente valores pelo Pix, use interface adaptável e receba suporte dedicado. Tudo pensado para praticidade, segurança e bons resultados.`,
      features: [
        {
          title: "Objetivos e Progresso",
          desc: "Estabeleça metas e acompanhe sua evolução para manter constância nos resultados.",
        },
        {
          title: "Recursos que Expandem",
          desc: "Aproveite bônus, rodadas gratuitas e funções exclusivas para ampliar ganhos.",
        },
        {
          title: "Experiência Imersiva",
          desc: "Design e áudio atrativos que mantêm seu interesse por mais tempo.",
        },
        {
          title: "Apoio e Materiais",
          desc: "Tenha guias práticos e suporte em português para solucionar dúvidas a qualquer hora.",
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
      title: "Abra sua Conta e Ative os Benefícios",
      desc: "Junte-se à 76k, receba recompensas de boas-vindas e participe de promoções exclusivas com regras objetivas e suporte 24h.",
    },
  ],
};
</script>
