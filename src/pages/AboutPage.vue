<template>
  <section>
    <PromoSection :text="heroText" :textOnly="true" />
    <H2Section :h2Section="h2Section[0]" />
    <H2Section :h2Section="h2Section[1]" />
    <CardList :cardList="cardList" />
    <!-- <PromoCards v-if="data.promoCards" :cards="data.promoCards" /> -->
  </section>
</template>

<script setup lang="ts">
import CardList from "@/components/list/CardList.vue";
import PromoSection from "@/components/PromoSection.vue";
import { useRouteBasedText } from "@/composables/useRouteBasedText.js";
import H2Section from "@/components/H2Section.vue";

// Use route-based text
const heroText = useRouteBasedText().h1;

const h2Section = [
  {
    title: "Quem Somos – 36t.com",
    desc: `A 36t.com é uma plataforma inovadora dedicada a oferecer a melhor experiência em entretenimento digital. Desde a fundação da 36t.com, unimos tecnologia, segurança e diversão em um só lugar, criando um ambiente confiável e cheio de oportunidades para nossos usuários.<br/><br/>A equipe da 36t.com é formada por profissionais apaixonados por jogos, tecnologia e atendimento ao cliente, sempre empenhados em superar expectativas e criar novas possibilidades para a comunidade.<br/><br/>Nossos diferenciais:<br/>• Anos de experiência no mercado digital<br/>• Equipe multidisciplinar e apaixonada<br/>• Compromisso com a inovação<br/>• Foco total na satisfação do usuário<br/>• Ambiente seguro e transparente<br/><br/>Na 36t.com, acreditamos que o entretenimento online deve ser seguro, moderno e acessível para todos os jogadores.`,
  },
  {
    title: "Nossa Missão – 36t.com",
    desc: `Na 36t.com, nossa missão é oferecer uma experiência de entretenimento digital que seja segura, moderna e emocionante para todos os usuários. Acreditamos que tecnologia e diversão devem caminhar juntas, e por isso desenvolvemos uma plataforma completa que reúne cassino online, caça-níqueis, pôquer e apostas esportivas em um único lugar.<br/><br/>Trabalhamos para que a 36t.com seja referência em inovação e qualidade. Cada funcionalidade, promoção e recurso do nosso site e aplicativo é pensada para proporcionar mais praticidade, rapidez e transparência ao jogador.<br/><br/>Nossa equipe busca constantemente superar expectativas, oferecendo um ambiente de confiança, com suporte dedicado e ferramentas de proteção de dados avançadas. Queremos que cada usuário encontre na 36t.com um espaço onde a diversão seja segura e as oportunidades estejam sempre ao alcance.<br/><br/>Mais do que uma plataforma, a 36t.com tem a missão de transformar o entretenimento online em uma experiência única.`,
  },
];

const cardList = [
  {
    icon: "Building",
    bg: "bg-primary",
    title: "Quem Somos",
    description: `Somos uma plataforma inovadora dedicada a oferecer a melhor experiência em entretenimento digital. Desde nossa fundação, buscamos unir tecnologia, segurança e diversão em um só lugar, proporcionando aos nossos usuários um ambiente confiável e repleto de oportunidades. Nossa equipe é formada por profissionais apaixonados por jogos, tecnologia e atendimento ao cliente, sempre prontos para superar expectativas e criar novas possibilidades para a comunidade.`,
    list: [
      "Anos de experiência no mercado digital",
      "Equipe multidisciplinar e apaixonada",
      "Compromisso com a inovação",
      "Foco total na satisfação do usuário",
      "Ambiente seguro e transparente",
    ],
    button: "Conheça Nossa História",
    buttonClass: "font-semibold py-2 px-4 rounded-md text-left mt-4",
    cardClass:
      "bg-primary rounded-lg shadow-md px-6 py-5 text-left flex flex-col items-center text-left",
    titleClass: "text-3xl font-semibold text-white mt-2",
    contentClass: "text-white text-base leading-relaxed w-full text-left",
    listClass: "list-disc ml-6 mt-4 text-left text-white",
  },
  {
    icon: "Target",
    bg: "bg-white",
    title: "Nossa Missão",
    description: `Nossa missão é democratizar o acesso ao entretenimento digital de qualidade, promovendo diversão responsável, inclusão e inovação. Trabalhamos diariamente para criar um ambiente onde todos possam se sentir bem-vindos, seguros e motivados a explorar novas experiências. Acreditamos que o entretenimento pode transformar vidas, aproximar pessoas e inspirar conquistas.`,
    listTitle: "Nossos compromissos:",
    list: [
      "Acessibilidade para todos os públicos",
      "Promoção do jogo responsável",
      "Investimento contínuo em tecnologia",
      "Transparência em todas as ações",
      "Apoio à comunidade e causas sociais",
    ],
    button: "Saiba Mais Sobre Nossa Missão",
    buttonClass: "font-semibold py-2 px-4 rounded-md mt-4",
    cardClass:
      "bg-white rounded-lg shadow-lg px-8 py-6 flex flex-col items-center text-left",
    titleClass: "text-2xl font-bold text-primary",
    contentClass: "text-gray-900 text-base leading-relaxed w-full",
    listClass: "list-decimal ml-6 mt-2 text-left text-gray-900",
    listTitleClass: "mt-3 font-bold",
  },
  {
    icon: "Users",
    bg: "bg-primary",
    title: "Nosso Time",
    description: `Contamos com um time diverso, criativo e altamente qualificado, formado por especialistas em tecnologia, atendimento, marketing e design. Valorizamos a colaboração, o respeito e o desenvolvimento contínuo, pois acreditamos que pessoas motivadas e bem preparadas são a chave para o sucesso de qualquer projeto. Juntos, buscamos criar soluções inovadoras e experiências memoráveis para nossos usuários.`,
    list: [
      "Profissionais experientes e dedicados",
      "Ambiente de trabalho colaborativo",
      "Capacitação e atualização constante",
      "Cultura de respeito e inclusão",
      "Foco em resultados e excelência",
    ],
    button: "Conheça Nossa Equipe",
    buttonClass: "font-semibold py-2 px-6 rounded-md mt-6",
    cardClass:
      "bg-primary rounded-xl shadow-md px-8 py-8 flex flex-col items-center text-left",
    titleClass: "text-2xl font-bold text-white",
    contentClass: "text-white text-base leading-relaxed w-full",
    listClass: "list-disc ml-6 mt-4 text-left text-white",
  },
  {
    icon: "Eye",
    bg: "bg-white",
    title: "Nossa Visão",
    description: `Queremos ser referência global em entretenimento digital, reconhecidos pela inovação, responsabilidade e impacto positivo na vida das pessoas. Buscamos crescer de forma sustentável, expandindo nossos serviços e contribuindo para o desenvolvimento do setor e da sociedade.`,
    features: [
      {
        title: "Inovação Contínua",
        desc: "Investimos em novas tecnologias e tendências para surpreender nossos usuários.",
      },
      {
        title: "Responsabilidade Social",
        desc: "Apoiamos projetos e iniciativas que promovem o bem-estar coletivo.",
      },
      {
        title: "Excelência no Atendimento",
        desc: "Buscamos superar expectativas em cada interação.",
      },
      {
        title: "Crescimento Sustentável",
        desc: "Expandimos nossos horizontes com ética e responsabilidade.",
      },
    ],
    button: "Veja Nossos Objetivos",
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

// const data = {
//   promoCards: [
//     {
//       emoji: "💬",
//       title: "Atendimento Personalizado",
//       desc: "Nossa equipe de atendimento está disponível para ajudar você em todas as etapas: dúvidas sobre cadastro, depósitos, saques, promoções e muito mais. Entre em contato pelos nossos canais oficiais e receba suporte rápido, cordial e eficiente, sempre que precisar.",
//       button: "Fale com o Suporte",
//     },
//   ],
// };
</script>
