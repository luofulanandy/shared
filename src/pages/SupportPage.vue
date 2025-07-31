<template>
  <section>
    <PromoSection :text="heroText" :textOnly="true" />
    <H2Section :h2Section="h2SectionData" />
    <div class="flex flex-col justify-center items-center">
      <img
        src="/img/img (32).jpg"
        alt=""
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

// Use route-based text
const heroText = useRouteBasedText().h1;

const h2SectionData = {
  title: "Como Entrar em Contato com o Suporte da 36t.com",
  desc: "Entrar em contato com o Suporte da 36t.com é rápido e simples. A plataforma oferece diferentes canais de atendimento para garantir que todas as dúvidas sejam resolvidas da melhor forma. Ao acessar a área de suporte no site oficial, o jogador pode escolher entre chat online, e-mail ou formulário de contato. No chat, o atendimento é imediato, ideal para questões rápidas relacionadas a cassino online, apostas esportivas, bônus e pagamentos. Já o e-mail é recomendado para solicitações mais detalhadas ou envio de documentos. A 36t prioriza a segurança e a eficiência, oferecendo suporte em português para facilitar a comunicação. Independentemente do canal escolhido, a equipe está pronta para atender todos os usuários com agilidade."
};

const cardList = [
  {
    icon: "HelpCircle",
    bg: "bg-primary",
    title: "Perguntas Frequentes (FAQ)",
    description: `Encontre respostas rápidas para as dúvidas mais comuns sobre cadastro, depósitos, saques, promoções e funcionamento da plataforma. Nossa seção de perguntas frequentes é constantemente atualizada para garantir que você tenha sempre as informações mais recentes e relevantes ao seu alcance. Caso não encontre a resposta que procura, utilize nossos canais de atendimento para falar diretamente com nossa equipe.`,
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
    title: "Atendimento ao Cliente",
    description: `Nossa equipe de atendimento está disponível para ajudar você em todas as etapas da sua experiência. Seja para esclarecer dúvidas, resolver problemas técnicos ou receber sugestões, nosso suporte é rápido, cordial e eficiente. Entre em contato pelos nossos canais oficiais e receba assistência personalizada sempre que precisar.`,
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
    title: "Segurança e Privacidade",
    description: `Sua segurança é nossa prioridade. Adotamos protocolos avançados de proteção de dados e monitoramento constante para garantir que suas informações estejam sempre protegidas. Saiba mais sobre nossas políticas de privacidade, autenticação em duas etapas e dicas para manter sua conta segura.`,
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
    title: "Comunidade e Dicas",
    description: `Participe da nossa comunidade, compartilhe experiências e aprenda com outros usuários. Acompanhe dicas, tutoriais e novidades para aproveitar ao máximo todos os recursos da plataforma. Juntos, construímos um ambiente colaborativo e seguro para todos.`,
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