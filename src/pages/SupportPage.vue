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
      title: "Assistência Permanente: Auxílio Integral em Português",
      description: `Estamos disponíveis para auxiliar você a qualquer momento do dia ou da noite através do chat, proporcionando soluções velozes para questões sobre acesso, Pix, cadastro, campanhas e configurações de conta. Serviço eficiente e direcionado às suas necessidades.`,
      list: [
        "Descubra o título ideal para seu perfil",
        "Configure seu orçamento de forma estratégica",
        "Desenvolva estratégias eficientes para conquistar vitórias",
        "Aprimore constantemente suas competências no jogo",
        "Explore ao máximo com vivência completa",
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
      title: "Centro de Auxílio: Soluções Velozes e Transparentes",
      description: `Navegue nossa biblioteca de conhecimento com tutoriais sequenciais sobre cadastro, validação, correção de problemas técnicos e ativação de campanhas. Material funcional e de compreensão simples.`,
      list: [
        "Procedimentos para recuperar acesso e senha",
        "Manual para transferências e retiradas via Pix",
        "Informações sobre campanhas e vantagens",
        "Etapas para validar sua conta",
        "Correções para falhas e otimizações no funcionamento",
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
      title: "Proteção e Privacidade: Resguardo Completo dos Seus Dados",
      description: `Empregamos tecnologia de criptografia sofisticada e vigilância antifraude contínua para proteger suas informações. Nossos procedimentos transparentes de validação asseguram um ambiente protegido e confiável.`,
      list: [
        "Tecnologia de criptografia de nível superior",
        "Vigilância antifraude ativa em tempo real",
        "Validação de conta simplificada",
        "Alertas e comunicados relevantes",
        "Orientações fundamentais de segurança digital",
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
      title: "Ferramentas e Recursos Essenciais",
      description: `Acesse soluções funcionais para uma vivência mais produtiva: tutoriais interativos, FAQ abrangente, auxílio imediato e monitoramento contínuo das suas solicitações.`,
      features: [
        {
          title: "Tutoriais Abrangentes",
          desc: "Aprenda com guias visuais que esclarecem detalhadamente como utilizar cada ferramenta da plataforma.",
        },
        {
          title: "Navegação Otimizada",
          desc: "Localize rapidamente as páginas e funcionalidades mais relevantes.",
        },
        {
          title: "Auxílio Imediato",
          desc: "Obtenha soluções instantâneas via chat e acompanhe cada fase do seu atendimento.",
        },
        {
          title: "Assistência Individualizada",
          desc: "Nossa equipe oferece auxílio personalizado, com dedicação e gentileza em cada aspecto.",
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