<template>
  <section>
    <PromoSection :text="heroText" :textOnly="true" />
    <H2Section :h2Section="data.h2Section[0]" />
    <H2Section :h2Section="data.h2Section[1]" />
    <div class="flex flex-col justify-center items-center">
      <img
        src="/img/img (33).jpg"
        alt=""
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

const heroText = useRouteBasedText().h1;

const cardList = [
  {
    icon: "Sparkle",
    bg: "bg-primary",
    title: "Por Que Registrar na 36t.com? Descubra os Benefícios da 36t",
    description: `Ao se registrar na 36t.com, você desbloqueia uma série de vantagens exclusivas criadas para oferecer a melhor experiência possível. Desde o acesso a jogos exclusivos da 36t até promoções personalizadas, cada usuário cadastrado faz parte de uma comunidade que valoriza segurança, transparência e inovação. A equipe da 36t.com trabalha constantemente para trazer novidades, suporte dedicado e um ambiente digital seguro onde você pode se divertir com tranquilidade.

Além disso, quem se registra na 36t tem acesso prioritário a lançamentos, eventos especiais e recursos avançados, como histórico de jogos, controle de gastos e personalização de perfil. Não perca a chance de fazer parte de um universo onde o entretenimento é levado a sério e o usuário vem sempre em primeiro lugar. Cadastre-se na 36t.com agora e aproveite todos esses benefícios!`,
    list: [
      "Acesso a promoções exclusivas e bônus de boas-vindas",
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
    title: "Segurança e Proteção de Dados – 36t.com",
    description: `A segurança dos seus dados na 36t.com é nossa prioridade máxima. A 36t utiliza tecnologia de ponta para garantir que todas as informações pessoais e financeiras estejam protegidas contra qualquer tipo de ameaça. Nossa plataforma conta com criptografia avançada, autenticação em duas etapas e monitoramento constante para detectar e prevenir atividades suspeitas.

Além disso, a 36t.com segue rigorosamente normas internacionais de proteção de dados, oferecendo total transparência sobre como suas informações são utilizadas. Nossa equipe de especialistas está sempre disponível para esclarecer dúvidas e orientar sobre as melhores práticas de segurança digital.

Ao registrar-se na 36t, você pode confiar que sua privacidade está em boas mãos e que seu lazer online será sempre seguro e protegido por tecnologia de última geração.`,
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
    title: "Cadastro Simples e Rápido – 36t.com",
    description: `Pensando na sua comodidade, a 36t.com desenvolveu um processo de cadastro intuitivo e eficiente. Em poucos minutos, você cria sua conta na 36t e já pode começar a explorar todas as funcionalidades da plataforma. Solicitamos apenas as informações essenciais, garantindo agilidade sem abrir mão da segurança.

O formulário de cadastro da 36t.com é claro, objetivo e totalmente adaptado para todos os dispositivos, facilitando o acesso tanto pelo computador quanto pelo celular. Se preferir, utilize o cadastro rápido via redes sociais ou e-mail para ainda mais praticidade.

A missão da 36t é eliminar barreiras e tornar sua experiência a melhor possível desde o primeiro contato, para que você aproveite jogos, promoções e recursos sem complicação.`,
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
    title: "Benefícios e Promoções Especiais da 36t.com para Quem se Cadastra na 36t",
    description: `Ao registrar-se na 36t.com, você garante acesso imediato a uma série de promoções criadas especialmente para novos usuários da 36t. São bônus de boas-vindas, rodadas grátis, cashback e muito mais! Todas as campanhas da 36t.com são atualizadas regularmente para oferecer sempre as melhores oportunidades.

Fique atento às notificações para não perder nenhuma novidade. Além disso, usuários ativos da 36t participam automaticamente de sorteios e programas de fidelidade, acumulando pontos que podem ser trocados por prêmios incríveis.

Convide amigos para a 36t.com e ganhe recompensas extras. Aqui, cada cadastro é valorizado e recompensado com benefícios exclusivos, tornando sua experiência de entretenimento ainda mais emocionante e vantajosa.`,
    features: [
      {
        title: "Bônus de Boas-Vindas",
        desc: "Receba um bônus especial no seu primeiro depósito e aumente suas chances de ganhar desde o início.",
      },
      {
        title: "Cashback Semanal",
        desc: "Parte das suas apostas retorna para você toda semana, aumentando ainda mais sua diversão.",
      },
      {
        title: "Sorteios Exclusivos",
        desc: "Participe de sorteios mensais com prêmios em dinheiro, viagens e muito mais.",
      },
      {
        title: "Programa de Indicação",
        desc: "Convide amigos, ganhe bônus e aumente sua rede de benefícios.",
      },
    ],
    button: "Ver Todas as Promoções",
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

const data = {
  promoCards: [
    {
      emoji: "", // no need
      title: "Atendimento Personalizado",
      desc: "Nossa equipe de atendimento está disponível para ajudar você em todas as etapas: dúvidas sobre cadastro, depósitos, saques, promoções e muito mais. Entre em contato pelos nossos canais oficiais e receba suporte rápido, cordial e eficiente, sempre que precisar.",
      button: "Fale com o Suporte",
    },
  ],
  h2Section: [
    {
      title: "Como Registrar 36t.com Passo a Passo",
      desc: `Registrar 36t.com é simples, rápido e seguro. Para começar, acesse o site oficial da 36t.com e clique no botão “Registrar”. Preencha corretamente os dados solicitados, como nome, e‑mail e senha. Em seguida, confirme o cadastro através do link enviado para o seu e‑mail.<br/><br/>Após confirmar, sua conta já estará ativa e pronta para uso. Agora você poderá fazer login e acessar todos os recursos da plataforma: cassino online, caça‑níqueis, pôquer e apostas esportivas.<br/><br/>O processo de registrar 36t.com foi desenvolvido para ser fácil e intuitivo, garantindo a segurança dos seus dados e permitindo que você comece a jogar em poucos minutos.`,
    },
    {
      title: "Atendimento Personalizado 36t.com",
      desc: `A equipe de atendimento da 36t.com está sempre disponível para ajudar você em todas as etapas: desde dúvidas sobre cadastro na 36t, depósitos, saques e promoções até qualquer outra necessidade. Ao entrar em contato pelos canais oficiais da 36t.com, você recebe um suporte rápido, cordial e eficiente sempre que precisar. O objetivo da 36t é garantir que cada jogador tenha uma experiência tranquila e segura, contando com um atendimento dedicado em todos os momentos.`,
    },
  ],
};
</script>
