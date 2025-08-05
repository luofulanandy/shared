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
    <CardList :cardList="cardList" />
  </section>
</template>

<script setup lang="ts">
import CardList from "@/components/list/CardList.vue";
import PromoCards from "@/components/PromoCards.vue";
import PromoSection from "@/components/PromoSection.vue";
import { useRouteBasedText } from "@/composables/useRouteBasedText.js";
import H2Section from "@/components/H2Section.vue";
import { useCardList } from "@/composables/useCardList";
const { list } = useCardList({ startIdx: 26, count: 1 });

const heroText = useRouteBasedText().h1;
const h2Text = useRouteBasedText().h2;

// Card list containing registration benefits and information sections
// These cards explain why users should register and what benefits they get
const cardList = [
  {
    icon: "Sparkle",
    bg: "bg-primary",
    title:
      "Benefícios Exclusivos ao se Registrar na 79h.com – Descubra Novas Oportunidades",
    description: `Ao criar sua conta na 79h.com, você desbloqueia vantagens únicas e experiências inesquecíveis. Aproveite promoções personalizadas, participe de uma comunidade segura e tenha acesso a inovações constantes. Nossa equipe trabalha para garantir suporte dedicado e um ambiente protegido, tornando seu entretenimento mais tranquilo e confiável.

Além disso, usuários registrados recebem prioridade em lançamentos, eventos especiais e recursos avançados, podendo gerenciar preferências e personalizar sua experiência. Faça parte do universo 79h.com e aproveite tudo o que preparamos para você!`,
    list: [
      "Vantagens exclusivas e oportunidades únicas",
      "Participação em eventos e competições especiais",
      "Atendimento personalizado e suporte prioritário",
      "Ferramentas de proteção e gestão de conta",
      "Comunidade unida em ambiente seguro",
    ],
    button: "Crie sua Conta Agora",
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
    title: "Privacidade e Segurança Garantidas – 79h.com",
    description: `Na 79h.com, sua privacidade é prioridade. Utilizamos tecnologia de ponta para proteger seus dados pessoais e financeiros, eliminando riscos e vulnerabilidades. O sistema conta com criptografia avançada, autenticação múltipla e monitoramento constante para prevenir qualquer atividade suspeita.

Seguimos normas internacionais de proteção de dados e garantimos total transparência no uso das informações. Nossa equipe está sempre disponível para esclarecer dúvidas e orientar sobre práticas seguras.

Ao se registrar, confie na proteção da 79h.com e aproveite entretenimento com tranquilidade!`,
    listTitle: "Recursos de segurança:",
    list: [
      "Proteção total na transmissão de dados",
      "Verificação de identidade e autenticação",
      "Monitoramento contínuo de atividades",
      "Normas e regulamentação acessíveis",
      "Equipe pronta para suporte imediato",
    ],
    button: "Veja Nossas Soluções de Segurança",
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
    title: "Cadastro Rápido e Prático – 79h.com",
    description: `Pensando em sua comodidade, a 79h.com oferece um processo de cadastro simples e instantâneo. Crie sua conta em poucos passos e comece a explorar todas as funcionalidades disponíveis. Solicitamos apenas informações essenciais, garantindo agilidade e segurança.

A interface é intuitiva e adaptada para qualquer dispositivo, seja computador, tablet ou smartphone. Também é possível se registrar usando redes sociais ou e-mail, tornando tudo ainda mais fácil.

Nosso compromisso é eliminar barreiras e proporcionar uma experiência positiva desde o primeiro acesso!`,
    list: [
      "Formulário simples e preenchimento rápido",
      "Cadastro instantâneo por redes sociais",
      "Compatível com todos os dispositivos",
      "Suporte disponível para dúvidas",
      "Validação imediata do registro",
    ],
    button: "Cadastre-se Agora",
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
      "Promoções e Recompensas Especiais – 79h.com para Usuários Registrados",
    description: `Ao se registrar na 79h.com, você tem acesso imediato a promoções exclusivas e recompensas incríveis. Aproveite benefícios pensados para iniciantes, participe de programas de fidelidade e receba novidades constantemente.

Fique atento aos comunicados para não perder nenhuma oportunidade. Usuários ativos participam automaticamente de competições e programas de reconhecimento, acumulando pontos que podem ser trocados por prêmios.

Convide amigos para a 79h.com e multiplique suas vantagens! Aqui, cada usuário é valorizado e recebe benefícios que tornam o entretenimento ainda mais vantajoso.`,
    features: [
      {
        title: "Recompensas Especiais",
        desc: "Ganhe bônus na primeira movimentação e aumente suas chances de ganhar.",
      },
      {
        title: "Retornos Frequentes",
        desc: "Parte dos investimentos retorna semanalmente, prolongando a diversão.",
      },
      {
        title: "Reconhecimento Ativo",
        desc: "Acumule pontos e troque por prêmios exclusivos na 79h.com.",
      },
      {
        title: "Oportunidades Exclusivas",
        desc: "Acesse promoções e vantagens criadas para usuários cadastrados.",
      },
    ],
    button: "Veja Todas as Vantagens",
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

// Promotional cards data for registration page
// Contains additional promotional content and support information
const data = {
  promoCards: [
    {
      emoji: "", // no need
      title: "Atendimento Personalizado",
      desc: "Nossa equipe de atendimento está disponível para ajudar você em todas as etapas: dúvidas sobre cadastro, depósitos, saques, promoções e muito mais. Entre em contato pelos nossos canais oficiais e receba suporte rápido, cordial e eficiente, sempre que precisar.",
      button: "Fale com o Suporte",
    },
  ],
};
</script>
