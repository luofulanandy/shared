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
          v-for="({ icon, title, description }, index) in cardList"
          :key="title"
          class="bg-primaryrounded-lg shadow-md px-6 py-5 text-left flex flex-col items-start"
        >
          <CardHeader class="mb-3 w-full text-left">
            <CardTitle class="text-3xl font-semibold text-white mt-2">
              {{ title }}
            </CardTitle>
          </CardHeader>

          <CardContent
            class="text-white text-base leading-relaxed w-full text-left"
          >
            {{ description }}
          </CardContent>

          <Button
            class="mt-4 bg-primary font-semibold py-2 px-4 text-white rounded-md text-left"
          >
            Saiba mais
          </Button>
        </Card>
      </div>
    </div>
    <!-- Card List -->
    <h2 class="heading-2 text-center">Canais de Atendimento ao Cliente</h2>
    <PromoCards :cards="data.promoCards" />
  </section>
</template>

<script setup lang="ts">
import Card from "@/components/ui/card/Card.vue";
import Accordion from "../components/ui/accordion/Accordion.vue";
import FAQ from "@/components/ui/faq/FAQ.vue";
import Button from "@/components/ui/button/Button.vue";
import { Sparkle } from "lucide-vue-next";
import { reactive } from "vue";
import PromoCards from "@/components/PromoCards.vue";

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
    icon: "blocks",
    title: "Crie Confiança na Sua Marca",
    description:
      "A confiança é fundamental para o sucesso de qualquer plataforma online. Ao oferecer um ambiente seguro, transparente e com atendimento eficiente, você conquista a fidelidade dos seus usuários. Invista em comunicação clara, políticas justas e suporte ágil para garantir que seus clientes se sintam protegidos e valorizados em todas as etapas da experiência.",
  },
];
const data = {
  promoCards: [
    {
      emoji: "🐟",
      title:
        "Surfe na Diversão: Prêmios Surpreendentes nos Jogos de Pesca da J1.com!",
      desc: `Prepare-se para viver uma aventura inesquecível nos jogos de pesca da J1.com, onde cada jogada é uma nova oportunidade de capturar peixes valiosos e conquistar recompensas extraordinárias. Sinta-se como um verdadeiro pescador, explorando cenários coloridos e ouvindo sons que tornam a experiência ainda mais realista. Use suas habilidades e estratégias para fisgar os melhores prêmios, aproveitando ao máximo as promoções e bônus exclusivos que só a J1.com oferece para os apaixonados por jogos de pesca. Não deixe a diversão para depois: venha desafiar seus limites, competir com outros jogadores e celebrar grandes vitórias! Aqui, cada momento é uma chance de superar desafios e conquistar seu lugar entre os melhores pescadores virtuais!`,
      button: "Jogue Agora e Conquiste Grandes Prêmios!",
    },
    {
      emoji: "💬",
      title: "Atendimento Personalizado",
      desc: "Nossa equipe de atendimento está disponível para ajudar você em todas as etapas: dúvidas sobre cadastro, depósitos, saques, promoções e muito mais. Entre em contato pelos nossos canais oficiais e receba suporte rápido, cordial e eficiente, sempre que precisar.",
      button: "Fale com o Suporte",
    },
  ],
};
</script>
