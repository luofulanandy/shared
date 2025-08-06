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

    <CardList :cardList="cardList" />
  </section>
</template>

<script setup lang="ts">
import CardList from "@/components/list/CardList.vue";
import PromoSection from "@/components/PromoSection.vue";
import H2Section from "@/components/H2Section.vue";
import { useRouteBasedText } from "@/composables/useRouteBasedText.js";
import { useCardList } from "@/composables/useCardList";
const { list } = useCardList({ startIdx: 27, count: 1 });

// Use route-based text
const heroText = useRouteBasedText().h1;
const h2Text = useRouteBasedText().h2;

// Card list containing support and help information sections
// These cards provide different types of support and assistance to users
const cardList = [
  {
    icon: "HelpCircle",
    bg: "bg-primary",
    title: "Perguntas Frequentes Respondidas",
    description: `Encontre soluções rápidas para as dúvidas mais comuns sobre cadastro, movimentações, saques, benefícios e funcionamento da plataforma. Esta seção é atualizada regularmente para garantir informações úteis e de fácil acesso. Precisa de mais suporte? Converse diretamente com nossos especialistas pelos canais oficiais e obtenha respostas detalhadas.`,
    list: [
      "Como faço para criar minha conta?",
      "Quais são as opções de movimentação disponíveis?",
      "Como participar das promoções e eventos?",
      "Como atualizar meus dados de acesso?",
      "Como entrar em contato com o suporte especializado?",
    ],
    button: "Confira as Perguntas Frequentes",
    buttonClass: "font-semibold py-2 px-4 rounded-md text-left mt-4",
    cardClass:
      "bg-primary rounded-lg shadow-md px-6 py-5 text-left flex flex-col items-center text-left",
    titleClass: "text-3xl font-semibold text-white mt-2",
    contentClass: "text-white text-base leading-relaxed w-full text-left",
    listClass: "list-disc ml-6 mt-4 text-left text-white",
  },
  {
    icon: "Headphones",
    bg: "bg-white",
    title: "Atendimento Ágil e Especializado",
    description: `Nossa equipe está sempre pronta para ajudar em qualquer etapa da sua experiência. Seja para dúvidas técnicas, sugestões ou orientações, oferecemos atendimento cordial, eficiente e personalizado. Entre em contato pelos canais oficiais e receba suporte sob medida para sua necessidade, com agilidade e atenção.`,
    list: [
      "Atendimento imediato e contínuo",
      "Suporte via e-mail e chat",
      "Ajuda pela plataforma digital",
      "Assistência por redes sociais",
      "Respostas rápidas e eficazes para todos",
    ],
    button: "Fale com o Suporte Agora",
    buttonClass: "font-semibold py-2 px-4 rounded-md mt-4",
    cardClass:
      "bg-white rounded-lg shadow-lg px-8 py-6 flex flex-col items-center text-left",
    titleClass: "text-2xl font-bold text-primary",
    contentClass: "text-gray-900 text-base leading-relaxed w-full",
    listClass: "list-disc ml-6 mt-4 text-left text-gray-900",
  },
  {
    icon: "ShieldCheck",
    bg: "bg-primary",
    title: "Segurança e Privacidade em Primeiro Lugar",
    description: `Sua proteção é nossa prioridade. Utilizamos sistemas avançados para proteger seus dados, com monitoramento constante e recomendações para manter suas informações sempre seguras. Consulte nossas políticas de privacidade e saiba como protegemos você em todos os momentos, com transparência e responsabilidade.`,
    list: [
      "Proteção total dos dados pessoais",
      "Verificação dupla de acesso e autenticação",
      "Monitoramento contínuo da plataforma",
      "Políticas claras e acessíveis a todos",
      "Equipe dedicada à segurança dos usuários",
    ],
    button: "Conheça Nossas Medidas de Segurança",
    buttonClass: "font-semibold py-2 px-6 rounded-md mt-6",
    cardClass:
      "bg-primary rounded-xl shadow-md px-8 py-8 flex flex-col items-center text-left",
    titleClass: "text-2xl font-bold text-white",
    contentClass: "text-white text-base leading-relaxed w-full",
    listClass: "list-disc ml-6 mt-4 text-left text-white",
  },
  {
    icon: "Users",
    bg: "bg-white",
    title: "Comunidade Ativa e Colaborativa",
    description: `Participe da comunidade, compartilhe experiências e aprenda com outros usuários. Aproveite tutoriais, novidades e eventos para tirar o máximo proveito da plataforma. Juntos, criamos um ambiente colaborativo, seguro e cheio de oportunidades para todos os membros.`,
    features: [
      {
        title: "Ambiente Colaborativo",
        desc: "Compartilhe dúvidas e soluções com outros participantes.",
      },
      {
        title: "Conteúdo Educativo",
        desc: "Acesse materiais para todos os níveis de conhecimento e aprendizado.",
      },
      {
        title: "Atualizações Constantes",
        desc: "Fique por dentro das novidades e melhorias da plataforma.",
      },
      {
        title: "Eventos e Premiações",
        desc: "Participe de competições e ganhe recompensas exclusivas e especiais.",
      },
    ],
    button: "Participe da Comunidade Agora",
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
];
</script> 