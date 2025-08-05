<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
import HowToStart from "@/components/HowToStart.vue";
import Card from "@/components/ui/card/Card.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import PromoCards from "@/components/PromoCards.vue";
import PromoSection from "@/components/PromoSection.vue";
import { useCardList } from "@/composables/useCardList";
import { useRouteBasedText } from "@/composables/useRouteBasedText";

// Use the composable for game cards【
const { list, handleCardAction } = useCardList({ startIdx: 0, count: 10 });
// Get hero text from route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title: "Experiências Táticas na 79h.com",
  },
  howToStartSteps: [
    {
      title: "Escolha Sua Aventura Ideal",
      desc: "Explore nosso catálogo exclusivo de experiências táticas da 79h.com e descubra uma aventura que desperte seu interesse.",
    },
    {
      title: "Personalize Seu Investimento",
      desc: "Determine o montante do seu investimento através controles intuitivos disponíveis conforme suas possibilidades financeiras.",
    },
    {
      title: "Planeje e Conquiste",
      desc: "Alcance objetivos utilizando ferramentas especializadas. Aplique comandos precisos através joystick conquistando vitórias extraordinárias.",
    },
    {
      title: "Maximize Seus Recursos",
      desc: "Nossas aventuras disponibilizam power-ups extraordinários. Utilize-os estrategicamente garantindo vantagens multiplicadas!",
    },
    {
      title: "Mergulhe na Aventura",
      desc: "Contemple cenários deslumbrantes incluindo ambientação sonora criando momentos verdadeiramente memoráveis.",
    },
    {
      title: "Obtenha Gratificações",
      desc: "Acompanhe instruções detalhadas através plataforma assegurando benefícios extraordinários instantaneamente.",
    },
    {
      title: "Sucesso nas conquistas táticas!",
      desc: "Aplicando estas recomendações, estará perfeitamente preparado explorando aventuras táticas na 79h.com.",
    },
  ],
  cards: [
    {
      title:
        "Explore o Universo: Conheça as Experiências Extraordinárias dos Aventureiros nos Desafios Táticos da 79h.com",
      desc: `Descubra sensações incríveis experimentadas através milhares aventureiros desbravando desafios táticos na 79h.com! Participantes destacam ambientes deslumbrantes incluindo efeitos audiovisuais extraordinários transformando momentos individuais criando batalhas estratégicas memoráveis. Satisfação planejando movimentos conquistando recompensas surpreendentes incentiva aventureiros retornando constantemente descobrindo novidades. Disponibilizamos inúmeras possibilidades incluindo mecânicas revolucionárias atendendo diferentes preferências. Adicionalmente, gratificações exclusivas multiplicam entretenimento aumentando possibilidades vitoriosas significativamente. Aproveite oportunidades extraordinárias—integre-se comunidade 79h.com imediatamente descobrindo razões cativando inúmeros aventureiros através experiências táticas! Desenvolva estratégias personalizadas garantindo momentos verdadeiramente inesquecíveis!`,
    },
  ],
  promoCards: [
    {
      emoji: "🎯",
      title:
        "Aventuras Táticas: Conquistas Extraordinárias através Desafios Estratégicos da 79h.com!",
      desc: `Experiências táticas através Plataforma 79h.com proporcionam momentos únicos combinando estratégia entretenimento extraordinário. Aventureiros descobrem ambientes táticos impressionantes desenvolvendo movimentos estratégicos recebendo gratificações exclusivas personalizadas. Emoções surgem através jogabilidade inovadora exigindo precisão planejamento conquistando recompensas surpreendentes. Utilizando recursos audiovisuais revolucionários criamos experiências imersivas incentivando retornos constantes. Adicionalmente, 79h.com disponibiliza promoções extraordinárias através desafios táticos multiplicando chances vitoriosas significativamente. Participe descobrindo possibilidades conquistando recompensas extraordinárias através estratégias na Plataforma 79h.com!`,
      button: "Inicie Aventuras Táticas Agora!",
    },
  ],
};
</script>

<template>
  <div>
    <section class="page-wrap">
      <PromoSection :text="heroText" :textOnly="true" />

      <!-- Hero -->
      <Hero imgUrl="/banner/banner-79h-1.jpg" />

      <!-- Grid Container  -->
      <h2 class="text-3xl font-bold mb-8 text-center text-primary">
        Jogue na 79h.com
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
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
            <div class="text-xs font-extrabold text-primary mb-1 leading-tight">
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
    </section>
  </div>
</template>
<style scoped></style>
