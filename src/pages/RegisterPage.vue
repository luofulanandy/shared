<template>
  <section class="page-wrap">
    <!-- <Accordion :isExpandable="false" /> -->
    <!-- <h2 class="heading-2 mt-8">Perguntas Frequentes (FAQ)</h2> -->
    <!-- Card -->
    <div
      class="container mx-auto px-4 py-8 sm:py-12 max-w-screen-md text-center"
    >
      <div class="space-y-6">
        <Card
          v-for="(card, index) in cardList"
          :key="card.title"
          :class="card.cardClass"
        >
          <component
            :is="iconMap[card.icon]"
            class="mb-6 mx-auto"
            :class="[
              index === 2 ? 'w-28 h-28 text-primary' : 'w-20 h-20',
              card.bg === 'bg-white' ? 'text-primary' : 'text-white',
            ]"
            aria-hidden="true"
          />
          <CardHeader class="mb-3 w-full text-center">
            <CardTitle :class="card.titleClass">{{ card.title }}</CardTitle>
          </CardHeader>
          <CardContent :class="card.contentClass">
            <p v-if="card.description">{{ card.description }}</p>
            <ul v-if="card.list" :class="card.listClass">
              <li v-for="item in card.list" :key="item">{{ item }}</li>
            </ul>
            <div v-if="card.listTitle" :class="card.listTitleClass">
              {{ card.listTitle }}
            </div>
            <ol
              v-if="
                card.list &&
                card.listClass &&
                card.listClass.includes('decimal')
              "
              :class="card.listClass"
            >
              <li v-for="item in card.list" :key="item">{{ item }}</li>
            </ol>
            <div v-if="card.features" :class="card.featuresClass">
              <div
                v-for="feature in card.features"
                :key="feature.title"
                :class="card.featureBoxClass"
              >
                <h4 :class="card.featureTitleClass">{{ feature.title }}</h4>
                <p :class="card.featureDescClass">{{ feature.desc }}</p>
              </div>
            </div>
          </CardContent>
          <Button
            :class="[
              card.buttonClass,
              (index % 2 === 0)
                ? 'bg-white text-primary'
                : 'bg-primary text-white'
            ]"
          >
            {{ card.button }}
          </Button>
        </Card>
      </div>
    </div>
    <!-- Card List -->
    <PromoCards v-if="data.promoCards" :cards="data.promoCards" />
  </section>
</template>

<script setup lang="ts">
import Card from "@/components/ui/card/Card.vue";
import Accordion from "../components/ui/accordion/Accordion.vue";
import FAQ from "@/components/ui/faq/FAQ.vue";
import Button from "@/components/ui/button/Button.vue";
import { Sparkle, ShieldCheck, UserPlus, Gift } from "lucide-vue-next";
import { reactive } from "vue";
import PromoCards from "@/components/PromoCards.vue";

const iconMap = {
  Sparkle,
  ShieldCheck,
  UserPlus,
  Gift,
};

const faqList = reactive([
  {
    question: "Como faço para me cadastrar?",
    answer:
      "Clique em 'Registrar' no topo da página, preencha seus dados pessoais, crie uma senha segura e siga as instruções para concluir o cadastro. Em poucos minutos, sua conta estará pronta para uso!",
    category: "Conta",
  },
  {
    question: "Como posso fazer um depósito?",
    answer:
      "Acesse a área de depósitos, escolha o método desejado (Pix, transferência bancária, boleto, etc.), informe o valor e siga as instruções na tela. O saldo será creditado rapidamente após a confirmação do pagamento.",
    category: "Depósitos",
  },
  {
    question: "Quais são as regras dos jogos?",
    answer:
      "Cada jogo possui regras específicas. Consulte o menu de ajuda dentro do próprio jogo para ver detalhes sobre funcionamento, apostas, bônus e formas de ganhar. Se tiver dúvidas, entre em contato com nosso suporte!",
    category: "Jogos",
  },
]);

const cardList = [
  {
    icon: "Sparkle",
    bg: "bg-primary",
    title: "Por Que Registrar? Descubra os Benefícios Exclusivos",
    description: `Ao se registrar em nossa plataforma, você desbloqueia uma série de vantagens pensadas para proporcionar a melhor experiência possível. Desde o acesso a jogos exclusivos até promoções personalizadas, cada usuário cadastrado faz parte de uma comunidade que valoriza segurança, transparência e inovação. Nossa equipe trabalha constantemente para oferecer novidades, suporte dedicado e um ambiente digital onde você pode se divertir com tranquilidade. Além disso, usuários registrados têm acesso prioritário a lançamentos, eventos especiais e funcionalidades avançadas, como histórico de jogos, controle de gastos e personalização de perfil. Não perca a chance de fazer parte de um universo onde o entretenimento é levado a sério e o usuário está sempre em primeiro lugar. Cadastre-se agora e comece a aproveitar todos esses benefícios!`,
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
      "bg-primary rounded-lg shadow-md px-6 py-5 text-left flex flex-col items-center text-center",
    titleClass: "text-3xl font-semibold text-white mt-2",
    contentClass: "text-white text-base leading-relaxed w-full text-left",
    listClass: "list-disc ml-6 mt-4 text-left text-white",
  },
  {
    icon: "ShieldCheck",
    bg: "bg-white",
    title: "Segurança e Proteção de Dados",
    description: `A segurança dos seus dados é nossa prioridade máxima. Utilizamos tecnologia de ponta para garantir que todas as informações pessoais e financeiras estejam protegidas contra qualquer tipo de ameaça. Nossa plataforma conta com criptografia avançada, autenticação em duas etapas e monitoramento constante para detectar e prevenir atividades suspeitas. Além disso, seguimos rigorosamente as normas internacionais de proteção de dados, oferecendo total transparência sobre como suas informações são utilizadas. Nossa equipe de especialistas está sempre disponível para esclarecer dúvidas e orientar sobre as melhores práticas de segurança digital. Ao se registrar, você pode confiar que sua privacidade está em boas mãos e que seu lazer será sempre seguro.`,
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
      "bg-white rounded-lg shadow-lg px-8 py-6 flex flex-col items-center text-center",
    titleClass: "text-2xl font-bold text-primary",
    contentClass: "text-gray-900 text-base leading-relaxed w-full",
    listClass: "list-decimal ml-6 mt-2 text-left text-gray-900",
    listTitleClass: "mt-3 font-bold",
  },
  {
    icon: "UserPlus",
    bg: "bg-primary",
    title: "Cadastro Simples e Rápido",
    description: `Pensando na sua comodidade, desenvolvemos um processo de cadastro intuitivo e eficiente. Em poucos minutos, você cria sua conta e já pode começar a explorar todas as funcionalidades da plataforma. Solicitamos apenas as informações essenciais, garantindo agilidade sem abrir mão da segurança. O formulário é claro, objetivo e adaptado para todos os dispositivos, facilitando o acesso tanto pelo computador quanto pelo celular. Se preferir, utilize o cadastro rápido via redes sociais ou e-mail para ainda mais praticidade. Nossa missão é eliminar barreiras e tornar sua experiência a melhor possível desde o primeiro contato.`,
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
      "bg-primary rounded-xl shadow-md px-8 py-8 flex flex-col items-center text-center",
    titleClass: "text-2xl font-bold text-white",
    contentClass: "text-white text-base leading-relaxed w-full",
    listClass: "list-disc ml-6 mt-4 text-left text-white",
  },
  {
    icon: "Gift",
    bg: "bg-white",
    title: "Promoções e Vantagens Exclusivas para Novos Usuários",
    description: `Ao se registrar, você garante acesso imediato a uma série de promoções pensadas especialmente para novos usuários. São bônus de boas-vindas, rodadas grátis, cashback e muito mais! Nossas campanhas são atualizadas regularmente para oferecer sempre as melhores oportunidades. Fique atento às notificações e não perca nenhuma novidade. Além disso, usuários ativos participam automaticamente de sorteios e programas de fidelidade, acumulando pontos que podem ser trocados por prêmios incríveis. Aproveite para convidar amigos e ganhar recompensas extras. Aqui, cada cadastro é valorizado e recompensado!`,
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
      "bg-white rounded-2xl shadow-xl px-10 py-10 flex flex-col items-center text-center",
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
      emoji: "💬",
      title: "Atendimento Personalizado",
      desc: "Nossa equipe de atendimento está disponível para ajudar você em todas as etapas: dúvidas sobre cadastro, depósitos, saques, promoções e muito mais. Entre em contato pelos nossos canais oficiais e receba suporte rápido, cordial e eficiente, sempre que precisar.",
      button: "Fale com o Suporte",
    },
  ],
};
</script>
