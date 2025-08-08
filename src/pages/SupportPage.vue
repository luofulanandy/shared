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
      icon: "HelpCircle",
      bg: "bg-primary",
      title: "Suporte 24h: Atendimento Especializado em Português",
      description: `Nossa equipe está disponível 24 horas por dia via chat para resolver todas as suas dúvidas sobre login, Pix, cadastro, bônus e configurações da conta. Atendimento ágil e especializado.`,
      list: [
        "Encontre o jogo ideal para você",
        "Defina seu orçamento de forma inteligente",
        "Crie estratégias eficientes para ganhar",
        "Maximize seu potencial no jogo",
        "Desfrute de cada momento com total imersão",
      ],

      cardClass:
        "bg-primary rounded-lg shadow-md px-6 py-5 text-left flex flex-col items-center text-left",
      titleClass: "text-3xl font-semibold text-white mt-2",
      contentClass: "text-white text-base leading-relaxed w-full text-left",
      listClass: "list-disc ml-6 mt-4 text-left text-white",
    },
    {
      icon: "Headphones",
      bg: "bg-white",
      title: "Central de Ajuda: Soluções Rápidas e Práticas",
      description: `Acesse nossa central de ajuda completa com guias detalhados sobre cadastro, verificação de conta, solução de problemas técnicos e ativação de bônus. Tutoriais simples e diretos.`,
      list: [
        "Recuperação de acesso e senha",
        "Depósitos e saques via Pix",
        "Bônus e promoções",
        "Verificação de conta",
        "Erros técnicos e desempenho",
      ],

      cardClass:
        "bg-white rounded-lg shadow-lg px-8 py-6 flex flex-col items-center text-left",
      titleClass: "text-2xl font-bold text-primary",
      contentClass: "text-gray-900 text-base leading-relaxed w-full",
      listClass: "list-disc ml-6 mt-4 text-left text-gray-900",
    },
    {
      icon: "ShieldCheck",
      bg: "bg-primary",
      title: "Segurança e Privacidade: Sua Proteção é Nossa Prioridade",
      description: `Utilizamos criptografia avançada e sistemas de monitoramento antifraude para proteger seus dados. Processos de verificação transparentes garantem um ambiente seguro e confiável.`,
      list: [
        "Criptografia de ponta",
        "Monitoramento antifraude",
        "Verificação de conta simplificada",
        "Alertas e notificações úteis",
        "Boas práticas de segurança",
      ],

      cardClass:
        "bg-primary rounded-xl shadow-md px-8 py-8 flex flex-col items-center text-left",
      titleClass: "text-2xl font-bold text-white",
      contentClass: "text-white text-base leading-relaxed w-full",
      listClass: "list-disc ml-6 mt-4 text-left text-white",
    },
    {
      icon: "Users",
      bg: "bg-white",
      title: "Recursos e Ferramentas Úteis",
      description: `Aproveite nossos recursos práticos para uma experiência mais fluida: tutoriais interativos, FAQ detalhado, chat ao vivo e acompanhamento em tempo real das suas solicitações.`,
      features: [
        {
          title: "Tutoriais Interativos",
          desc: "Aprenda rapidamente com nossos guias visuais sobre as principais funcionalidades da plataforma.",
        },
        {
          title: "Acesso Rápido",
          desc: "Navegue facilmente pelas páginas mais importantes e acesse recursos essenciais.",
        },
        {
          title: "Suporte Instantâneo",
          desc: "Receba respostas imediatas no chat e acompanhe o status das suas solicitações em tempo real.",
        },
        {
          title: "Atendimento Personalizado",
          desc: "Nossa equipe especializada oferece suporte dedicado com atenção aos detalhes e cordialidade.",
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