<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
import HowToStart from "@/components/HowToStart.vue";
import Card from "@/components/ui/card/Card.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import PromoCards from "@/components/PromoCards.vue";
import { useCardList } from "@/composables/useCardList";
import { useRouteBasedText } from "@/composables/useRouteBasedText";

// Use the composable for game cards
const { list, handleCardAction } = useCardList({ startIdx: 20, count: 6 });

// Get hero text from route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title: "Vivências Inovadoras na 68q.com",
  },
  gridSection: {
    title: "Entretenimento Incrível na 68q.com",
  },
  howToStartSteps: [
    {
      title: "Encontre Sua Trajetória Ideal",
      desc: "Explore universo inovador via 68q.com incluindo 'Master Conquest' também 'Rush Victory'. Cada vivência proporciona instantes especiais contemplando cenários impressionantes. Encontre aventuras adaptadas preferências pessoais, independente conhecimento prévio. Analise informações completas selecionando opção perfeitamente adequada.",
    },
    {
      title: "Configure Seu Investimento",
      desc: "Configure montante aplicado usando painel natural disponível plataforma. Comece valores reduzidos familiarizando-se mecânicas apresentadas.",
    },
    {
      title: "Crie Táticas Vencedoras",
      desc: "Atinga objetivos usando ferramentas especializadas. Use comandos exatos via aparelho maximizando resultados impressionantes.",
    },
    {
      title: "Amplifique Seus Ativos",
      desc: "Vivências inovadoras via 68q.com oferecem benefícios únicos incluindo melhorias. Recursos multiplicam conquistas potencializando resultados consideravelmente. Use vantagens estrategicamente alcançando objetivos extraordinários.",
    },
    {
      title: "Explore Horizontes Infinitos",
      desc: "Observe cenários impressionantes incluindo áudio envolvente proporcionando instantes realmente inesquecíveis. Integre-se completamente universo inovador via 68q.com.",
    },
    {
      title: "Conquiste Prêmios",
      desc: "Siga instruções completas via plataforma garantindo recompensas imediatamente. 68q.com oferece métodos diversos transferências. Observe critérios estabelecidos períodos determinados.",
    },
    {
      title: "Conquistas Impressionantes Esperam!",
      desc: "Aplicando estas instruções, encontrará preparação ideal explorando vivências inovadoras via 68q.com. Explore possibilidades superando expectativas. Sucesso acompanhará jornada!",
    },
  ],
  cards: [
    {
      title:
        "Descubra Sensações: Explore Motivos Cativando Participantes através Vivências Inovadoras na 68q.com",
      desc: `Adentre dimensão extraordinária proporcionando emoções infinitas! Vivências inovadoras via 68q.com conquistaram incontáveis participantes contemplando ambientes impressionantes incluindo áudio envolvente transportando aventureiros criando cenários épicos memoráveis. Instantes pessoais proporcionam descobertas especiais repletas possibilidades extraordinárias conquistando recompensas impressionantes alcançando objetivos valiosos rendendo prêmios incríveis. Comunidade participativa permanece disponível compartilhando conhecimentos vivências tornando vivência realmente envolvente. Adicionalmente benefícios únicos multiplicam possibilidades vencedoras transformando sessões particulares momentos inesquecíveis. Aproveite oportunidade integrando-se universo extraordinário: participe 68q.com explore vivências inovadoras disponíveis descobrindo motivos cativando incontáveis participantes através plataforma! Mergulhe profundamente aproveitando instantes repletos surpresas conquistas memoráveis!`,
    },
    {
      title: "Sistemas Inovadores - Tecnologia Moderna",
      desc: `Vivências inovadoras via 68q.com implementam sistemas inovadores elevando instantes dimensões extraordinárias. Usando processamentos modernos movimentações realistas inteligência computacional sofisticada cada interação proporciona sensações autênticas envolventes. Tecnologia implementada assegura instantes especiais oferecendo desafios adaptativos acompanhando preferências pessoais.`,
    },
    {
      title: "Participantes Unidos - Compartilhando Conquistas",
      desc: `Integre-se comunidade extraordinária reunindo aventureiros apaixonados emoções adrenalina. Via 68q.com compartilhe conhecimentos participe discussões desenvolva parcerias diferentes participantes. Interações multiplicam possibilidades proporcionando dimensões adicionais criando conexões duradouras amizades verdadeiras.`,
    },
  ],
  promoCards: [
    {
      emoji: "⚡",
      title:
        "Descubra Horizontes: Conquistas Impressionantes através Vivências Inovadoras na 68q.com!",
      desc: `Prepare-se vivenciando instantes inesquecíveis através vivências inovadoras 68q.com proporcionando oportunidades especiais alcançando objetivos valiosos conquistando recompensas impressionantes. Sinta-se protagonista extraordinário explorando ambientes impressionantes contemplando áudio realista multiplicando sensações autênticas. Use habilidades estratégias alcançando prêmios extraordinários aproveitando benefícios únicos oferecidos unicamente via 68q.com atendendo aventureiros apaixonados. Inicie imediatamente: descubra horizontes supere limites celebre conquistas memoráveis! Aqui instantes proporcionam oportunidades superando expectativas alcançando posição destacada participantes extraordinários!`,
      button: "Inicie Vivências Conquistando Recompensas!",
    },
  ],
};
</script>

<template>
  <div>
    <section>
      <div class="page-wrap mx-auto flex flex-col px-4">
        <PromoSection :text="heroText" :textOnly="true" />
        <!-- Hero -->
        <Hero imgUrl="/banner/banner-68q-3.jpg" />

        <!-- Grid Container  -->
        <h2 class="text-3xl font-bold mb-8 text-center text-primary">
          {{ data.gridSection.title }}
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div
            v-for="({ imgUrl, title, tag, alt }, index) in list"
            :key="index"
            class="w-full bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg shadow border border-primary/20 overflow-hidden hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col mx-auto"
          >
            <div
              class="relative flex items-center justify-center overflow-hidden h-50 bg-white"
            >
              <img
                :src="imgUrl"
                :alt="alt"
                class="w-full h-full object-contain"
              />
              <span
                v-if="tag"
                class="absolute top-1 left-1 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md uppercase tracking-wide bg-primary"
              >
                {{ tag }}
              </span>
            </div>
            <div class="flex-1 flex flex-col p-2 bg-white">
              <div
                class="text-xs font-extrabold text-primary mb-1 leading-tight"
              >
                {{ title }}
              </div>
              <Button
                class="inline-block mt-auto text-white font-semibold py-1 px-2 rounded shadow hover:brightness-110 transition-colors duration-200 text-center text-xs"
                @click="handleCardAction(index)"
              >
                Saiba Mais
              </Button>
            </div>
          </div>
        </div>
        <!-- Replace the promo cards section with the new component -->
        <PromoCards :cards="data.promoCards" />

        <!-- Card - How to start -->
        <HowToStart :steps="data.howToStartSteps" variant="bulletList" />
        <Card v-for="{ title, desc } in data.cards" :key="title">
          <CardHeader>
            <CardTitle>{{ title }}</CardTitle>
          </CardHeader>
          <CardContent>
            {{ desc }}
          </CardContent>
        </Card>
      </div>
    </section>
  </div>
</template>

<style scoped></style>
