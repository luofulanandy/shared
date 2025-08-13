<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
import HowToStart from "@/components/HowToStart.vue";
import Card from "@/components/ui/card/Card.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import PromoCards from "@/components/PromoCards.vue";
import GameCardList from "@/components/GameCardList.vue";
import Hero from "@/components/ui/hero/Hero.vue";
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
    title: "Benefícios Únicos da 5500bet",
    heroImg: "/banner/img (1).jpg", // unchanged, not text content
  },
  gridSection: {
    title: "Entretenimento Infinito na 5500bet",
  },
  howToStartSteps: [
    {
      title: "Encontre Sua Melhor Opção de Jogo",
      desc: "Opte entre slots clássicos, temáticos e jackpots que combinam com seu estilo. Identifique rapidamente sua preferência e inicie o entretenimento.",
    },
    {
      title: "Ajuste Seu Orçamento de Apostas",
      desc: "Modifique seus valores com simplicidade para manter controle durante as partidas. Ajuste os limites conforme sua estratégia pessoal.",
    },
    {
      title: "Estruture Suas Sessões com Objetivo",
      desc: "Estabeleça metas claras, faça intervalos inteligentes e utilize os recursos da plataforma para monitorar seu desempenho e progredir.",
    },
    {
      title: "Eleve Seu Desempenho nas Rodadas",
      desc: "Aproveite recompensas, rodadas gratuitas e multiplicadores para ampliar suas probabilidades. Explore recursos que melhoram seu desempenho.",
    },
    {
      title: "Experiência Imersiva em Cada Jogada",
      desc: "Visuais cativantes e trilha sonora envolvente tornam a vivência mais agradável. Jogue com fluidez no smartphone ou computador.",
    },
    {
      title: "Desbloqueie Benefícios com Facilidade",
      desc: "Siga instruções simples para liberar recompensas e rodadas gratuitas. Execute saques velozes e transparentes via Pix.",
    },
    {
      title: "Rumo a Conquistas Relevantes",
      desc: "Com missões progressivas, seus resultados aumentam rodada após rodada. Explore novidades e mantenha o ritmo nas apostas.",
    },
  ],
  cards: [
    {
      title: "Slots Cativantes e Desafios Empolgantes",
      desc: `Explore jogos variados, repletos de funcionalidades exclusivas e recompensas reais. Participe de eventos semanais, aproveite bônus e viva grandes emoções na 5500bet.`,
    },
  ],
  promoCards: [
    {
      emoji: "🎮",
      title: "Missões Dinâmicas e Recompensas Autênticas",
      desc: `Desfrute de ofertas com rodadas grátis, bônus e objetivos claros. Avance nas missões com diversão e segurança, garantindo recompensas reais.`,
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
