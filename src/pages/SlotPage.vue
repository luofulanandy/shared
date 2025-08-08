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

// Use the composable for game cards
const { list, handleCardAction } = useCardList({ startIdx: 5, count: 4 });

// Get hero text from route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title: "Vantagens Exclusivas na 76k.com",
    heroImg: "/banner/img (1).jpg", // unchanged, not text content
  },
  gridSection: {
    title: "Diversão Sem Limites na 76k.com",
  },
  howToStartSteps: [
    {
      title: "Escolha o Jogo Perfeito para Você",
      desc: "Descubra slots adequados ao seu estilo: clássicos, temáticos e jackpots. Encontre rapidamente o que combina com seu perfil e comece a girar.",
    },
    {
      title: "Ajuste Seu Orçamento Antes de Jogar",
      desc: "Defina valores com praticidade e mantenha o controle em cada sessão. Personalize limites conforme sua estratégia.",
    },
    {
      title: "Planeje suas Sessões com Objetivo",
      desc: "Estabeleça metas de aposta, faça pausas estratégicas e use recursos do site para acompanhar resultados e melhorar o desempenho.",
    },
    {
      title: "Eleve seu Potencial de Jogo",
      desc: "Aproveite bônus, rodadas grátis e multiplicadores para avançar com mais chances. Explore funcionalidades que ampliam sua performance.",
    },
    {
      title: "Imersão Total a Cada Giro",
      desc: "Gráficos atraentes e trilhas sonoras envolventes tornam cada rodada mais divertida. Jogue com fluidez no celular ou computador.",
    },
    {
      title: "Ative Recompensas sem Complicação",
      desc: "Aproveite instruções simples para liberar bônus e giros grátis. Saques via Pix com agilidade e transparência.",
    },
    {
      title: "Pronto para Grandes Conquistas",
      desc: "Com desafios progressivos, seus resultados evoluem rodada a rodada. Descubra novidades e mantenha seu ritmo de jogo.",
    },
  ],
  cards: [
    {
      title:
        "Explore Slots Incríveis e Desafios Empolgantes",
      desc: `Descubra jogos cativantes com temas variados, recursos especiais e prêmios reais. Participe de eventos semanais, aproveite bônus e viva experiências marcantes na 76k.com.`,
    },
  ],
  promoCards: [
    {
      emoji: "🎮",
      title:
        "Desafios Interativos e Recompensas de Verdade",
      desc: `Aproveite campanhas com giros grátis, bônus e metas claras. Evolua nas missões enquanto se diverte e acesse prêmios com transparência e segurança.`,
      button: "Comece Seus Desafios Agora",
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
        <Hero imgUrl="/banner/banner-76k-2.jpg" />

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
