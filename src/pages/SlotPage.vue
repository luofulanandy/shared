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
    title: "Aventuras Emocionantes na 95b.com",
    heroImg: "/banner/img (1).jpg", // or the actual URL if you want to hardcode it
  },
  gridSection: {
    title: "Entretenimento Garantido na 95b.com",
  },
  howToStartSteps: [
    {
      title: "Escolha Sua Jornada Perfeita",
      desc: "Explore nosso acervo exclusivo através aventuras emocionantes da 95b.com descobrindo experiências cativantes instantaneamente.",
    },
    {
      title: "Determine Seu Investimento",
      desc: "Personalize montante investido utilizando interface intuitiva disponível adequando-se possibilidades individuais.",
    },
    {
      title: "Planeje Suas Conquistas",
      desc: "Encontre recompensas utilizando mecanismos especializados. Aplique controles precisos através dispositivo alcançando resultados extraordinários.",
    },
    {
      title: "Potencialize Seus Recursos",
      desc: "Nossas aventuras disponibilizam power-ups extraordinários. Aplique-os estrategicamente multiplicando possibilidades vitoriosas!",
    },
    {
      title: "Explore Cada Momento",
      desc: "Contemple ambientes deslumbrantes incluindo sonorização imersiva proporcionando experiências verdadeiramente memoráveis.",
    },
    {
      title: "Conquiste Recompensas",
      desc: "Acompanhe orientações detalhadas através sistema garantindo benefícios extraordinários instantaneamente.",
    },
    {
      title: "Aventuras incríveis aguardam!",
      desc: "Utilizando estas sugestões, encontrará perfeita preparação desbravando aventuras emocionantes na 95b.com.",
    },
  ],
  cards: [
    {
      title:
        "Descubra Emoções: Explore Experiências Extraordinárias através Aventuras Emocionantes na 95b.com",
      desc: `Experimente sensações únicas compartilhadas através inúmeros aventureiros desbravando possibilidades na 95b.com! Participantes destacam cenários deslumbrantes incluindo ambientação audiovisual extraordinária transformando momentos individuais criando jornadas épicas memoráveis. Adrenalina descobrindo tesouros extraordinários conquistando gratificações surpreendentes incentiva exploradores retornando constantemente vivenciando novidades. Disponibilizamos infinitas possibilidades incluindo sistemas revolucionários atendendo diferentes preferências. Adicionalmente, benefícios exclusivos multiplicam entretenimento aumentando chances vitoriosas significativamente. Aproveite oportunidades extraordinárias—integre-se comunidade 95b.com imediatamente descobrindo razões cativando inúmeros aventureiros através experiências únicas! Explore horizontes garantindo momentos verdadeiramente inesquecíveis!`,
    },
  ],
  promoCards: [
    {
      emoji: "🎮",
      title: "Descubra Horizontes: Conquistas Extraordinárias através Aventuras Emocionantes da 95b.com!",
      desc: `Experimente sensações únicas através 95b.com, proporcionando momentos extraordinários descobrindo tesouros valiosos conquistando gratificações surpreendentes. Explore universos mágicos contemplando ambientes deslumbrantes incluindo sonorização imersiva desenvolvendo estratégias alcançando recompensas extraordinárias. Aproveite benefícios exclusivos disponibilizados unicamente através 95b.com atendendo aventureiros apaixonados. Inicie imediatamente: explore horizontes, supere expectativas conquistando vitórias memoráveis!`,
      button: "Comece Aventuras Extraordinárias!",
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
        <Hero imgUrl="/banner/banner-95b-2.jpg"  />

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
