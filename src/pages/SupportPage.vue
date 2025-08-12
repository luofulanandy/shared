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

    <CardList :listData="data.listData" />
  </section>
</template>

<script setup lang="ts">
import CardList from "@/components/list/CardList.vue";
import PromoSection from "@/components/PromoSection.vue";
import H2Section from "@/components/H2Section.vue";
import { useRouteBasedText } from "@/composables/useRouteBasedText.js";
import { useCardList } from "@/composables/useCardList";
const { list } = useCardList({ startIdx: 17, count: 1 });

// Use route-based text
const heroText = useRouteBasedText().h1;
const h2Text = useRouteBasedText().h2;

// Card list containing support and help information sections
// These cards provide different types of support and assistance to users
const data = {
  listData: [
    {
      icon: "fa-circle-question",
      bg: "bg-primary",
      title: "Atendimento 24h: Suporte Completo em Português",
      description: `Estamos prontos para ajudar você a qualquer hora do dia ou da noite por meio do chat, oferecendo respostas rápidas para questões sobre login, Pix, registro, promoções e ajustes de conta. Serviço ágil e focado nas suas necessidades.`,
      list: [
        "Encontre o jogo perfeito para seu estilo",
        "Defina seu orçamento de maneira estratégica",
        "Crie táticas eficazes para alcançar vitórias",
        "Melhore continuamente suas habilidades no jogo",
        "Aproveite ao máximo com experiência total",
      ],

      cardClass:
        "bg-primary rounded-lg shadow-md px-6 py-5 text-left flex flex-col items-center text-left",
      titleClass: "text-3xl font-semibold text-white mt-2",
      contentClass: "text-white text-base leading-relaxed w-full text-left",
      listClass: "list-disc ml-6 mt-4 text-left text-white",
    },
    {
      icon: "fa-headphones",
      bg: "bg-white",
      title: "Central de Ajuda: Respostas Rápidas e Claras",
      description: `Explore nossa base de conhecimento com guias passo a passo sobre registro, verificação, resolução de falhas técnicas e ativação de promoções. Conteúdo prático e de fácil compreensão.`,
      list: [
        "Procedimentos para recuperar acesso e senha",
        "Guia para depósitos e retiradas via Pix",
        "Detalhes sobre promoções e benefícios",
        "Passos para confirmar sua conta",
        "Soluções para erros e melhorias no desempenho",
      ],

      cardClass:
        "bg-white rounded-lg shadow-lg px-8 py-6 flex flex-col items-center text-left",
      titleClass: "text-2xl font-bold text-primary",
      contentClass: "text-gray-900 text-base leading-relaxed w-full",
      listClass: "list-disc ml-6 mt-4 text-left text-gray-900",
    },
    {
      icon: "fa-shield-halved",
      bg: "bg-primary",
      title: "Segurança e Confidencialidade: Proteção Total dos Seus Dados",
      description: `Utilizamos tecnologia de criptografia avançada e monitoramento antifraude constante para resguardar suas informações. Nossos processos claros de verificação garantem um ambiente seguro e confiável.`,
      list: [
        "Tecnologia de criptografia de alto nível",
        "Monitoramento antifraude ativo em tempo real",
        "Verificação de conta descomplicada",
        "Notificações e avisos relevantes",
        "Dicas essenciais de segurança digital",
      ],

      cardClass:
        "bg-primary rounded-xl shadow-md px-8 py-8 flex flex-col items-center text-left",
      titleClass: "text-2xl font-bold text-white",
      contentClass: "text-white text-base leading-relaxed w-full",
      listClass: "list-disc ml-6 mt-4 text-left text-white",
    },
    {
      icon: "fa-users",
      bg: "bg-white",
      title: "Recursos e Ferramentas Fundamentais",
      description: `Acesse soluções práticas para uma experiência mais eficiente: guias interativos, FAQ completo, suporte em tempo real e acompanhamento contínuo das suas solicitações.`,
      features: [
        {
          title: "Guias Detalhados",
          desc: "Aprenda com tutoriais visuais que explicam claramente como utilizar cada recurso da plataforma.",
        },
        {
          title: "Navegação Simplificada",
          desc: "Encontre rapidamente as páginas e funções mais importantes.",
        },
        {
          title: "Suporte Instantâneo",
          desc: "Obtenha respostas na hora via chat e acompanhe cada etapa do seu atendimento.",
        },
        {
          title: "Atendimento Personalizado",
          desc: "Nossa equipe presta suporte direcionado, com atenção e cordialidade em cada detalhe.",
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
};
</script>