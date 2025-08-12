<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
import HowToStart from "@/components/HowToStart.vue";
import Card from "@/components/ui/card/Card.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import PromoCards from "@/components/PromoCards.vue";
import GameCardList from "@/components/GameCardList.vue";
import { useCardList } from "@/composables/useCardList";
import { useRouteBasedText } from "@/composables/useRouteBasedText";
import PromoSection from "@/components/PromoSection.vue";

// Use the composable for game cards
const { list, handleCardAction } = useCardList({ startIdx: 5, count: 4 });

// Get hero text from route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title: "Vantagens Únicas da 5500bet",
    heroImg: "/banner/img (1).jpg", // unchanged, not text content
  },
  gridSection: {
    title: "Diversão Sem Fim na 5500bet",
  },
  howToStartSteps: [
    {
      title: "Encontre o Jogo Perfeito para Você",
      desc: "Selecione entre slots clássicos, temáticos e jackpots que combinam com seu estilo. Identifique rápido sua preferência e comece a jogar.",
    },
    {
      title: "Defina Seu Limite de Apostas",
      desc: "Configure seus valores com facilidade para manter controle durante as sessões. Ajuste os limites conforme sua estratégia pessoal.",
    },
    {
      title: "Organize Suas Sessões com Propósito",
      desc: "Estabeleça objetivos claros, faça pausas inteligentes e use as ferramentas da plataforma para acompanhar seu desempenho e melhorar.",
    },
    {
      title: "Potencialize Seus Resultados",
      desc: "Aproveite bônus, rodadas gratuitas e multiplicadores para aumentar suas chances. Explore funções que elevam sua performance.",
    },
    {
      title: "Imersão Total a Cada Jogada",
      desc: "Gráficos envolventes e trilha sonora imersiva tornam a experiência mais prazerosa. Jogue com fluidez no celular ou desktop.",
    },
    {
      title: "Ative Prêmios de Forma Simples",
      desc: "Siga passos fáceis para liberar bônus e rodadas grátis. Faça saques rápidos e transparentes via Pix.",
    },
    {
      title: "Prepare-se para Grandes Vitórias",
      desc: "Com desafios progressivos, seus resultados crescem rodada após rodada. Descubra novidades e mantenha o ritmo nas apostas.",
    },
  ],
  cards: [
    {
      title: "Slots Incríveis e Desafios Envolventes",
      desc: `Mergulhe em jogos variados, repletos de recursos exclusivos e prêmios reais. Participe de eventos semanais, aproveite bônus e viva grandes emoções na 5500bet.`,
    },
  ],
  promoCards: [
    {
      emoji: "🎮",
      title: "Desafios Dinâmicos e Recompensas Verdadeiras",
      desc: `Desfrute de promoções com rodadas grátis, bônus e objetivos claros. Avance nas missões com diversão e segurança, garantindo prêmios reais.`,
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
        <Hero imgUrl="/banner/banner-2.jpg" />

        <!-- Grid Container  -->
        <h2 class="text-3xl font-bold mb-8 text-center text-primary">
          {{ data.gridSection.title }}
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <GameCardList :list="list" @onClick="handleCardAction" />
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

<style scoped></style>
