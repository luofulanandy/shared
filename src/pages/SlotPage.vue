<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
import HowToStart from "@/components/HowToStart.vue";
import Card from "@/components/ui/card/Card.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import PromoCards from '@/components/PromoCards.vue';
import { useCardList } from "@/composables/useCardList";
import { useRouteBasedText } from "@/composables/useRouteBasedText";

// Use the composable for game cards
const { list, handleCardAction } = useCardList({ startIdx: 10, count: 8 });

// Get hero text from route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title: "Vivências Interativas na 79h.com",
    heroImg: "/banner/img (1).jpg", // or the actual URL if you want to hardcode it
  },
  gridSection: {
    title: "Diversão Incrível na 79h.com",
  },
  howToStartSteps: [
    {
      title: "Encontre Sua Aventura Perfeita",
      desc: "Explore através coleção especial vivências interativas via 79h.com descobrindo opções cativantes imediatamente.",
    },
    {
      title: "Configure Seu Investimento",
      desc: "Configure montante aplicação usando painel natural disponível adequando-se recursos pessoais.",
    },
    {
      title: "Crie Táticas Vencedoras",
      desc: "Encontre prêmios usando ferramentas especializadas. Use comandos exatos via aparelho alcançando resultados impressionantes.",
    },
    {
      title: "Amplifique Seus Ativos",
      desc: "Nossas vivências oferecem melhorias inovadoras. Use-as estrategicamente multiplicando possibilidades vencedoras!",
    },
    {
      title: "Vivencie Cada Instante",
      desc: "Observe cenários impressionantes incluindo áudio envolvente proporcionando vivências realmente inesquecíveis.",
    },
    {
      title: "Conquiste Prêmios",
      desc: "Siga instruções completas via sistema garantindo benefícios impressionantes imediatamente.",
    },
    {
      title: "Vivências incríveis esperam!",
      desc: "Usando estas instruções, encontrará preparação ideal explorando vivências interativas via 79h.com.",
    },
  ],
  cards: [
    {
      title:
        "Explore Sensações: Descubra Vivências Únicas através Vivências Interativas na 79h.com",
      desc: `Vivencie sensações especiais compartilhadas através milhares participantes explorando possibilidades via 79h.com! Exploradores destacam cenários impressionantes incluindo ambientação visual extraordinária transformando momentos pessoais criando jornadas épicas memoráveis. Adrenalina descobrindo tesouros extraordinários conquistando prêmios impressionantes incentiva exploradores retornando frequentemente vivenciando novidades. Oferecemos infinitas opções incluindo sistemas inovadores atendendo variadas preferências. Adicionalmente, benefícios únicos multiplicam diversão aumentando chances vencedoras consideravelmente. Aproveite oportunidades extraordinárias—junte-se comunidade 79h.com imediatamente descobrindo motivos cativando milhares participantes através vivências únicas! Explore horizontes garantindo momentos realmente inesquecíveis!`,
    },
  ],
  promoCards: [
    {
      emoji: "🎮",
      title: "Explore Horizontes: Conquistas Impressionantes através Vivências Interativas da 79h.com!",
      desc: `Vivencie sensações especiais via 79h.com, proporcionando momentos extraordinários descobrindo tesouros valiosos conquistando prêmios impressionantes. Explore universos mágicos contemplando ambientes impressionantes incluindo áudio envolvente desenvolvendo estratégias alcançando recompensas extraordinárias. Aproveite benefícios únicos oferecidos unicamente via 79h.com atendendo aventureiros apaixonados. Inicie imediatamente: explore horizontes, supere expectativas conquistando vitórias memoráveis!`,
      button: "Inicie Vivências Extraordinárias!",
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
        <Hero imgUrl="/banner/banner-79h-2.jpg"  />

        <!-- Grid Container  -->
        <h2 class="text-3xl font-bold mb-8 text-center text-primary">
          {{ data.gridSection.title }}
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div
            v-for="({ imgUrl, title, tag, alt }, index) in list"
            :key="index"
            class="w-full max-w-[220px] bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg shadow border border-primary/20 overflow-hidden hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col mx-auto"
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
        <!-- Card - Promo -->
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

<style scoped>
</style>
