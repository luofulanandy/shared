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
    title: "Desafios Dinâmicos na 79h.com",
  },
  gridSection: {
    title: "Diversão Extraordinária na 79h.com",
  },
  howToStartSteps: [
    {
      title: "Descubra Sua Aventura Perfeita",
      desc: "Explore universo dinâmico através 79h.com incluindo 'Conquest Master' também 'Victory Rush'. Cada experiência proporciona momentos únicos contemplando cenários deslumbrantes. Encontre aventuras adaptadas preferências individuais, independente conhecimento prévio. Analise informações detalhadas selecionando opção perfeitamente adequada.",
    },
    {
      title: "Personalize Seu Investimento",
      desc: "Determine montante investido utilizando interface intuitiva disponível plataforma. Comece valores reduzidos familiarizando-se mecânicas apresentadas.",
    },
    {
      title: "Desenvolva Estratégias Vitoriosas",
      desc: "Alcance objetivos utilizando ferramentas especializadas. Aplique comandos precisos através dispositivo maximizando resultados extraordinários.",
    },
    {
      title: "Potencialize Seus Recursos",
      desc: "Experiências dinâmicas através 79h.com disponibilizam benefícios exclusivos incluindo power-ups. Recursos multiplicam conquistas potencializando resultados significativamente. Aplique vantagens estrategicamente alcançando objetivos extraordinários.",
    },
    {
      title: "Explore Horizontes Infinitos",
      desc: "Contemple ambientes deslumbrantes incluindo sonorização imersiva proporcionando momentos verdadeiramente memoráveis. Integre-se completamente universo dinâmico através 79h.com.",
    },
    {
      title: "Conquiste Gratificações",
      desc: "Acompanhe orientações detalhadas através plataforma garantindo recompensas instantaneamente. 79h.com disponibiliza métodos diversos transferências. Observe critérios estabelecidos períodos determinados.",
    },
    {
      title: "Conquistas Extraordinárias Aguardam!",
      desc: "Aplicando estas recomendações, encontrará preparação perfeita desbravando experiências dinâmicas através 79h.com. Explore possibilidades superando expectativas. Sucesso acompanhará jornada!",
    },
  ],
  cards: [
    {
      title:
        "Explore Sensações: Descubra Razões Cativando Aventureiros através Experiências Dinâmicas na 79h.com",
      desc: `Adentre dimensão extraordinária proporcionando emoções infinitas! Experiências dinâmicas através 79h.com conquistaram incontáveis aventureiros contemplando ambientes deslumbrantes incluindo sonorização imersiva transportando participantes criando cenários épicos memoráveis. Momentos individuais proporcionam descobertas únicas repletas possibilidades extraordinárias conquistando recompensas surpreendentes alcançando objetivos valiosos rendendo gratificações incríveis. Comunidade participativa permanece disponível compartilhando conhecimentos vivências tornando experiência verdadeiramente envolvente. Adicionalmente benefícios exclusivos multiplicam possibilidades vitoriosas transformando sessões particulares momentos inesquecíveis. Aproveite oportunidade integrando-se universo extraordinário: participe 79h.com explore experiências dinâmicas disponíveis descobrindo razões cativando incontáveis aventureiros através plataforma! Mergulhe profundamente aproveitando instantes repletos surpresas conquistas memoráveis!`,
    },
    {
      title: "Sistemas Revolucionários - Inovação Tecnológica",
      desc: `Experiências dinâmicas através 79h.com implementam mecanismos revolucionários elevando momentos dimensões extraordinárias. Utilizando processamentos avançados movimentações realistas inteligência computacional sofisticada cada interação proporciona sensações autênticas envolventes. Tecnologia implementada assegura momentos únicos disponibilizando desafios adaptativos acompanhando preferências individuais.`,
    },
    {
      title: "Participantes Unidos - Compartilhando Conquistas",
      desc: `Integre-se comunidade extraordinária reunindo aventureiros apaixonados emoções adrenalina. Através 79h.com compartilhe conhecimentos participe discussões desenvolva parcerias diferentes participantes. Interações multiplicam possibilidades proporcionando dimensões adicionais criando conexões duradouras amizades verdadeiras.`,
    },
  ],
  promoCards: [
    {
      emoji: "⚡",
      title:
        "Explore Horizontes: Conquistas Extraordinárias através Experiências Dinâmicas na 79h.com!",
      desc: `Prepare-se vivenciando momentos inesquecíveis através experiências dinâmicas 79h.com proporcionando oportunidades únicas alcançando objetivos valiosos conquistando recompensas surpreendentes. Sinta-se protagonista extraordinário explorando ambientes deslumbrantes contemplando sonorização realista multiplicando sensações autênticas. Aplique habilidades estratégias alcançando gratificações extraordinárias aproveitando benefícios exclusivos disponibilizados unicamente através 79h.com atendendo aventureiros apaixonados. Inicie imediatamente: explore horizontes supere limites celebre conquistas memoráveis! Aqui momentos proporcionam oportunidades superando expectativas alcançando posição destacada participantes extraordinários!`,
      button: "Inicie Aventuras Conquistando Recompensas!",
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
        <Hero imgUrl="/banner/banner-79h-3.jpg" />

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
