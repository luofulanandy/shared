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
    title: "Missões Táticas na 68q.com",
  },
  howToStartSteps: [
    {
      title: "Encontre Sua Trajetória Ideal",
      desc: "Explore através coleção especial missões táticas via 68q.com descobrindo vivências despertando interesse imediatamente.",
    },
    {
      title: "Defina Seu Investimento",
      desc: "Configure montante aplicação usando painel natural disponível adequando-se fundos financeiros acessíveis.",
    },
    {
      title: "Crie Táticas Vencedoras",
      desc: "Atinga objetivos usando ferramentas especializadas. Use comandos exatos via aparelho conseguindo resultados impressionantes.",
    },
    {
      title: "Amplifique Seus Ativos",
      desc: "Nossas vivências oferecem melhorias inovadoras. Use-as estrategicamente multiplicando vantagens consideravelmente!",
    },
    {
      title: "Vivencie Cada Instante",
      desc: "Observe cenários impressionantes incluindo áudio envolvente proporcionando momentos realmente inesquecíveis.",
    },
    {
      title: "Ganhe Prêmios",
      desc: "Siga instruções completas via sistema garantindo benefícios impressionantes imediatamente.",
    },
    {
      title: "Triunfos táticos esperam!",
      desc: "Usando estas instruções, encontrará preparação ideal explorando missões táticas via 68q.com.",
    },
  ],
  cards: [
    {
      title:
        "Explore Realidades: Descubra Vivências Únicas através Participantes Missões Táticas via 68q.com",
      desc: `Vivencie sensações especiais compartilhadas através milhares participantes explorando missões táticas via 68q.com! Exploradores destacam cenários impressionantes incluindo recursos visuais extraordinários transformando momentos pessoais criando confrontos táticos memoráveis. Satisfação desenvolvendo ações conquistando prêmios impressionantes incentiva participantes retornando frequentemente descobrindo novidades. Oferecemos infinitas opções incluindo sistemas inovadores atendendo variadas preferências. Adicionalmente, benefícios únicos multiplicam diversão aumentando chances vencedoras consideravelmente. Aproveite oportunidades extraordinárias—junte-se comunidade 68q.com imediatamente descobrindo motivos cativando milhares participantes através vivências táticas! Desenvolva táticas personalizadas garantindo momentos realmente inesquecíveis!`,
    },
  ],
  promoCards: [
    {
      emoji: "🎯",
      title:
        "Missões Táticas: Conquistas Impressionantes através Vivências Estratégicas via 68q.com!",
      desc: `Vivências táticas via Plataforma 68q.com proporcionam momentos especiais combinando estratégia diversão extraordinário. Participantes descobrem ambientes táticos impressionantes desenvolvendo ações estratégicas recebendo prêmios únicos personalizados. Emoções surgem através jogabilidade inovadora exigindo exatidão planejamento conquistando recompensas impressionantes. Usando recursos visuais revolucionários criamos vivências envolventes incentivando retornos frequentes. Adicionalmente, 68q.com oferece promoções extraordinárias via missões táticas multiplicando chances vencedoras consideravelmente. Participe descobrindo possibilidades conquistando prêmios extraordinários através estratégias na Plataforma 68q.com!`,
      button: "Inicie Missões Táticas Agora!",
    },
  ],
};
</script>

<template>
  <div>
    <section class="page-wrap">
      <PromoSection :text="heroText" :textOnly="true" />

      <!-- Hero -->
      <Hero imgUrl="/banner/banner-68q-1.jpg" />

      <!-- Grid Container  -->
      <h2 class="text-3xl font-bold mb-8 text-center text-primary">
        Jogue na 68q.com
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
