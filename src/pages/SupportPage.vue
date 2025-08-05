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
    title: "Esclarecimentos Frequentes Disponibilizados",
    description: `Obtenha resoluções instantâneas questionamentos recorrentes relacionados registro movimentações retiradas benefícios funcionamento plataforma. Seção esclarecimentos permanece constantemente atualizada garantindo acesso informações relevantes atualizadas alcance imediato. Necessitando orientações adicionais utilize canais comunicação conversando diretamente especialistas disponíveis.`,
    list: [
      "Procedimento estabelecer credenciais?",
      "Possibilidades movimentações disponíveis?",
      "Procedimento integração promoções?",
      "Mecanismo renovação credenciais?",
      "Comunicação assistência especializada?",
    ],
    button: "Explore Esclarecimentos Disponíveis",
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
    title: "Assistência Especializada Personalizada",
    description: `Profissionais especializados permanecem disponíveis proporcionando suporte através diferentes momentos experiência plataforma. Necessitando esclarecimentos resoluções técnicas compartilhando sugestões valiosas assistência apresenta agilidade cordialidade eficiência extraordinária. Estabeleça comunicação através canais oficiais recebendo orientação personalizada conforme necessidades apresentadas.`,
    list: [
      "Comunicação instantânea ininterrupta",
      "Orientação correio eletrônico",
      "Esclarecimentos plataforma digital",
      "Assistência mídias sociais",
      "Resoluções imediatas efetivas",
    ],
    button: "Contate Especialistas",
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
    title: "Proteção Absoluta Privacidade Assegurada",
    description: `Segurança representa compromisso fundamental. Implementamos mecanismos avançados proteção informações monitoramento contínuo garantindo dados permaneçam completamente protegidos. Explore regulamentações privacidade verificação múltipla recomendações valiosas mantendo credenciais permanentemente protegidas.`,
    list: [
      "Proteção integral informações",
      "Verificação múltipla credenciais",
      "Supervisão ininterrupta plataforma",
      "Regulamentação transparente acessível",
      "Profissionais dedicados proteção",
    ],
    button: "Explore Mecanismos Proteção",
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
    title: "Participantes Unidos Conhecimentos Compartilhados",
    description: `Integre-se ativamente comunidade compartilhando experiências extraordinárias aprendendo através participantes experientes. Acompanhe orientações exclusivas tutoriais detalhados novidades aproveitando integralmente recursos disponibilizados plataforma. Conjuntamente desenvolvemos ambiente colaborativo protegido beneficiando participantes integralmente.`,
    features: [
      {
        title: "Ambiente Interativo",
        desc: "Compartilhe conhecimentos esclareça questionamentos através participantes comunidade.",
      },
      {
        title: "Materiais Instrutivos",
        desc: "Conteúdos desenvolvidos diferentes níveis conhecimento plataforma.",
      },
      {
        title: "Atualizações Constantes",
        desc: "Acompanhe desenvolvimentos recentes implementados sistema.",
      },
      {
        title: "Competições Premiações",
        desc: "Integre eventos extraordinários conquistando recompensas surpreendentes.",
      },
    ],
    button: "Integre Comunidade",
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