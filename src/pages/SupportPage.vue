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
    title: "Central de Perguntas Frequentes (FAQ)",
    description: `Encontre respostas imediatas para as dúvidas mais recorrentes sobre cadastro, depósitos, saques, promoções e funcionamento da plataforma. Nossa seção de perguntas frequentes é constantemente atualizada para garantir que você tenha sempre as informações mais recentes e relevantes ao seu alcance. Caso não encontre a resposta que procura, utilize nossos canais de atendimento para falar diretamente com nossa equipe especializada.`,
    list: [
      "Como criar uma conta?",
      "Quais métodos de pagamento estão disponíveis?",
      "Como participar das promoções?",
      "Como redefinir minha senha?",
      "Como entrar em contato com o suporte?",
    ],
    button: "Ver Todas as Perguntas",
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
    title: "Atendimento Personalizado ao Cliente",
    description: `Nossa equipe de atendimento está sempre disponível para auxiliar você em todas as etapas da sua experiência. Seja para esclarecer dúvidas, resolver problemas técnicos ou receber sugestões valiosas, nosso suporte é rápido, cordial e extremamente eficiente. Entre em contato pelos nossos canais oficiais e receba assistência personalizada sempre que precisar.`,
    list: [
      "Chat ao vivo 24/7",
      "Suporte por e-mail",
      "Central de ajuda online",
      "Atendimento via redes sociais",
      "Respostas rápidas e resolutivas",
    ],
    button: "Falar com o Suporte",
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
    title: "Segurança Integral e Privacidade Garantida",
    description: `Sua segurança é nossa prioridade máxima. Adotamos protocolos avançados de proteção de dados e monitoramento constante para garantir que suas informações estejam sempre completamente protegidas. Saiba mais sobre nossas políticas de privacidade, autenticação em duas etapas e dicas valiosas para manter sua conta sempre segura.`,
    list: [
      "Criptografia de dados",
      "Autenticação em duas etapas",
      "Monitoramento 24/7",
      "Política de privacidade transparente",
      "Equipe especializada em segurança",
    ],
    button: "Saiba Mais Sobre Segurança",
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
    title: "Comunidade Ativa e Dicas Valiosas",
    description: `Participe ativamente da nossa comunidade, compartilhe experiências enriquecedoras e aprenda com outros usuários experientes. Acompanhe dicas exclusivas, tutoriais detalhados e novidades para aproveitar ao máximo todos os recursos da plataforma. Juntos, construímos um ambiente colaborativo e seguro para todos os membros.`,
    features: [
      {
        title: "Fórum de Discussão",
        desc: "Troque ideias e tire dúvidas com outros membros da comunidade.",
      },
      {
        title: "Tutoriais e Guias",
        desc: "Conteúdo educativo para iniciantes e usuários avançados.",
      },
      {
        title: "Novidades e Atualizações",
        desc: "Fique por dentro das últimas novidades da plataforma.",
      },
      {
        title: "Eventos e Sorteios",
        desc: "Participe de eventos exclusivos e concorra a prêmios.",
      },
    ],
    button: "Acessar Comunidade",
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