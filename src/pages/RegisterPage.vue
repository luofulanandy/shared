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
      "Oportunidades Extraordinárias através Registro na 79h.com - Explore Possibilidades Exclusivas através 79h",
    description: `Realizando registro através 79h.com obtenha acesso imediato benefícios extraordinários desenvolvidos proporcionando experiências surpreendentes memoráveis. Contemplando possibilidades exclusivas através 79h incluindo promoções personalizadas participantes integram comunidade priorizando proteção integral transparência absoluta desenvolvimento contínuo. Profissionais 79h.com implementam constantemente inovações suporte especializado ambiente protegido garantindo entretenimento tranquilo seguro.

Adicionalmente participantes registrados através 79h recebem prioridade lançamentos eventos extraordinários funcionalidades avançadas incluindo acompanhamento detalhado administração recursos personalização completa preferências. Aproveite oportunidade integrando universo extraordinário onde entretenimento recebe dedicação máxima participantes representam prioridade absoluta. Registre-se 79h.com imediatamente desfrutando benefícios surpreendentes disponibilizados!`,
    list: [
      "Possibilidades extraordinárias benefícios exclusivos",
      "Integração eventos competições especiais",
      "Assistência personalizada prioridade garantida",
      "Mecanismos proteção administração perfil",
      "Participantes unidos ambiente protegido",
    ],
    button: "Registre-se Imediatamente",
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
    title: "Segurança Absoluta Informações Protegidas – 79h.com",
    description: `Garantimos proteção integral informações através 79h.com representando compromisso fundamental. Plataforma 79h implementa tecnologias avançadas assegurando dados pessoais financeiros permaneçam completamente protegidos eliminando possíveis vulnerabilidades. Sistema disponibiliza criptografia revolucionária verificação múltipla acompanhamento permanente identificando prevenindo atividades irregulares.

Adicionalmente 79h.com implementa rigorosamente regulamentações internacionais proteção informações disponibilizando transparência absoluta utilização dados coletados. Especialistas permanecem disponíveis esclarecendo questionamentos orientando práticas segurança adequadas.

Registrando-se através 79h confie plenamente privacidade receberá proteção extraordinária entretenimento permanecerá protegido tecnologias revolucionárias implementadas.`,
    listTitle: "Mecanismos proteção implementados:",
    list: [
      "Proteção integral transmissão informações",
      "Confirmação identidade autenticação múltipla",
      "Supervisão ininterrupta comportamentos suspeitos",
      "Regulamentação transparente acessível",
      "Profissionais capacitados resposta imediata",
    ],
    button: "Explore Mecanismos Proteção",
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
    title: "Procedimento Simplificado Instantâneo – 79h.com",
    description: `Priorizando praticidade absoluta 79h.com desenvolveu procedimento registro extremamente simplificado instantâneo. Rapidamente estabeleça credenciais através 79h começando explorar imediatamente possibilidades extraordinárias disponíveis. Solicitamos exclusivamente informações fundamentais garantindo velocidade mantendo segurança integral.

Interface registro através 79h.com apresenta simplicidade objetividade adaptação completa diferentes dispositivos permitindo acesso computadores smartphones tablets. Adicionalmente disponibilizamos registro instantâneo utilizando mídias sociais correio eletrônico proporcionando conveniência máxima.

Compromisso 79h representa eliminar dificuldades proporcionando experiência extraordinária primeiro momento permitindo aproveitamento completo entretenimento promoções funcionalidades disponíveis.`,
    list: [
      "Interface simplificada preenchimento rápido",
      "Registro instantâneo redes digitais",
      "Adaptação completa dispositivos diversos",
      "Assistência disponível esclarecimentos instantâneos",
      "Validação registro imediata",
    ],
    button: "Inicie Imediatamente",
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
      "Gratificações Promoções Extraordinárias através 79h.com Participantes Registrados através 79h",
    description: `Registrando-se através 79h.com obtenha instantaneamente possibilidades extraordinárias desenvolvidas especialmente participantes iniciantes através 79h. Contemplando gratificações exclusivas experiências ilimitadas retornos garantidos multiplicando possibilidades! Promoções através 79h.com permanecem atualizadas proporcionando oportunidades surpreendentes constantemente.

Acompanhe comunicações evitando perder possibilidades extraordinárias. Adicionalmente participantes ativos através 79h integram automaticamente competições programas reconhecimento acumulando pontuações convertidas recompensas surpreendentes.

Convide conhecidos através 79h.com multiplicando gratificações disponíveis. Plataforma valoriza reconhece participantes disponibilizando benefícios exclusivos transformando entretenimento experiência verdadeiramente extraordinária vantajosa.`,
    features: [
      {
        title: "Gratificações Extraordinárias",
        desc: "Contemple benefício surpreendente primeira movimentação multiplicando possibilidades vitoriosas instantaneamente.",
      },
      {
        title: "Retornos Periódicos",
        desc: "Parcela investimentos retorna semanalmente proporcionando entretenimento prolongado extraordinário.",
      },
      {
        title: "Reconhecimento Participação",
        desc: "Acumule créditos experiências convertendo gratificações exclusivas através 79h.com.",
      },
      {
        title: "Possibilidades Exclusivas",
        desc: "Explore oportunidades extraordinárias desenvolvidas exclusivamente participantes registrados plataforma.",
      },
    ],
    button: "Explore Possibilidades Disponíveis",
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
