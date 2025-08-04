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
      "Vantagens Exclusivas do Cadastro na 55c.com - Descubra os Benefícios Únicos da 55c",
    description: `Ao realizar seu cadastro na 55c.com, você conquista acesso a um conjunto de vantagens extraordinárias desenvolvidas para proporcionar a experiência mais excepcional possível. Desde o acesso privilegiado a jogos exclusivos da 55c até promoções personalizadas, cada usuário registrado integra uma comunidade que prioriza segurança máxima, transparência total e inovação constante. A equipe da 55c.com trabalha incessentemente para trazer novidades, suporte dedicado e um ambiente digital protegido onde você pode se divertir com total tranquilidade.

Além disso, quem se cadastra na 55c possui acesso prioritário a lançamentos, eventos especiais e recursos avançados, como histórico detalhado de jogos, controle de gastos e personalização completa de perfil. Não perca a oportunidade de fazer parte de um universo onde o entretenimento é tratado com seriedade e o usuário sempre vem em primeiro lugar. Cadastre-se na 55c.com agora e aproveite todos esses benefícios extraordinários!`,
    list: [
      "Acesso a promoções exclusivas e benefícios especiais",
      "Participação em sorteios e eventos especiais",
      "Suporte personalizado e atendimento prioritário",
      "Ferramentas de controle e segurança para sua conta",
      "Comunidade ativa e ambiente seguro",
    ],
    button: "Cadastre-se Agora",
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
    title: "Proteção Total e Segurança de Dados – 55c.com",
    description: `A proteção integral dos seus dados na 55c.com é nossa prioridade absoluta. A 55c utiliza tecnologia de última geração para garantir que todas as informações pessoais e financeiras estejam completamente protegidas contra qualquer tipo de ameaça. Nossa plataforma dispõe de criptografia avançada, autenticação em múltiplas etapas e monitoramento contínuo para detectar e prevenir atividades suspeitas.

Além disso, a 55c.com segue rigorosamente normas internacionais de proteção de dados, oferecendo total transparência sobre como suas informações são utilizadas. Nossa equipe de especialistas está sempre disponível para esclarecer dúvidas e orientar sobre as melhores práticas de segurança digital.

Ao cadastrar-se na 55c, você pode confiar plenamente que sua privacidade está em excelentes mãos e que seu lazer online será sempre seguro e protegido por tecnologia de última geração.`,
    listTitle: "Principais medidas de segurança:",
    list: [
      "Criptografia de ponta a ponta em todas as transações",
      "Verificação de identidade e autenticação em dois fatores",
      "Monitoramento 24/7 de atividades suspeitas",
      "Política de privacidade clara e acessível",
      "Equipe treinada e pronta para agir rapidamente",
    ],
    button: "Saiba Mais Sobre Segurança",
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
    title: "Cadastro Intuitivo e Eficiente – 55c.com",
    description: `Pensando na sua máxima conveniência, a 55c.com desenvolveu um processo de cadastro extremamente intuitivo e eficiente. Em poucos minutos, você cria sua conta na 55c e já pode começar a explorar todas as funcionalidades da plataforma. Solicitamos apenas as informações essenciais, garantindo agilidade sem comprometer a segurança.

O formulário de cadastro da 55c.com é claro, objetivo e totalmente adaptado para todos os dispositivos, facilitando o acesso tanto pelo computador quanto pelo celular. Se preferir, utilize o cadastro rápido via redes sociais ou e-mail para ainda mais praticidade.

A missão da 55c é eliminar todas as barreiras e tornar sua experiência a melhor possível desde o primeiro contato, para que você aproveite jogos, promoções e recursos sem qualquer complicação.`,
    list: [
      "Formulário objetivo e fácil de preencher",
      "Opção de cadastro rápido com redes sociais",
      "Interface responsiva para todos os dispositivos",
      "Suporte disponível para tirar dúvidas em tempo real",
      "Confirmação de cadastro instantânea",
    ],
    button: "Comece Agora",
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
      "Benefícios e Promoções Especiais da 55c.com para Quem se Cadastra na 55c",
    description: `Ao cadastrar-se na 55c.com, você garante acesso imediato a uma série de promoções criadas especialmente para novos usuários da 55c. São benefícios especiais, rodadas gratuitas, cashback e muito mais! Todas as campanhas da 55c.com são atualizadas regularmente para oferecer sempre as melhores oportunidades.

Fique atento às notificações para não perder nenhuma novidade. Além disso, usuários ativos da 55c participam automaticamente de sorteios e programas de fidelidade, acumulando pontos que podem ser trocados por prêmios incríveis.

Convide amigos para a 55c.com e ganhe recompensas extras. Aqui, cada cadastro é valorizado e recompensado com benefícios exclusivos, tornando sua experiência de entretenimento ainda mais emocionante e vantajosa.`,
    features: [
      {
        title: "Benefícios Especiais",
        desc: "Receba um benefício especial no seu primeiro depósito e aumente suas chances de ganhar desde o início.",
      },
      {
        title: "Cashback Semanal",
        desc: "Parte das suas apostas retorna para você toda semana, aumentando ainda mais sua diversão.",
      },
      {
        title: "Programa de Fidelidade",
        desc: "Acumule pontos a cada jogo e troque por prêmios exclusivos da 55c.com.",
      },
      {
        title: "Promoções Exclusivas",
        desc: "Acesso a ofertas especiais criadas apenas para usuários cadastrados na plataforma.",
      },
    ],
    button: "Veja Todos os Benefícios",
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
