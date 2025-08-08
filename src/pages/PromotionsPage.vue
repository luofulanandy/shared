<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
import HowToStart from "@/components/HowToStart.vue";
import Card from "@/components/ui/card/Card.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import PromoCards from "@/components/PromoCards.vue";
import PromoSection from "@/components/PromoSection.vue";
import GameCardList from "@/components/GameCardList.vue";
import { useCardList } from "@/composables/useCardList";
import { useRouteBasedText } from "@/composables/useRouteBasedText";

// Use the composable for game cards
const { list, handleCardAction } = useCardList({ startIdx: 0, count: 5 });
// Get hero text from route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title: "Ofertas Exclusivas 8rf.com: Missões e Desafios Ativos",
  },
  howToStartSteps: [
    {
      title: "Encontre o Desafio Ideal para Você",
      desc: "Explore a curadoria da 8rf.com e descubra missões adequadas ao seu perfil. Há opções para iniciantes e experientes, com objetivos claros e recompensas reais.",
    },
    {
      title: "Defina Seu Orçamento de Jogo",
      desc: "Ajuste valores com poucos cliques no painel de controle e jogue com responsabilidade. Personalize limites conforme sua realidade financeira.",
    },
    {
      title: "Crie Planos Eficientes para Ganhar",
      desc: "Estabeleça metas e use recursos práticos para acompanhar sua evolução. Transforme esforço em conquistas reais com ações objetivas.",
    },
    {
      title: "Potencialize Sua Estratégia",
      desc: "Aproveite funções poderosas para extrair o melhor de cada sessão. Use inteligência e ferramentas modernas para avançar com consistência.",
    },
    {
      title: "Imersão Total a Cada Segundo",
      desc: "Ambientes envolventes e trilhas sonoras marcantes elevam sua experiência. Viva momentos intensos com jogabilidade fluida e agradável.",
    },
    {
      title: "Garanta Suas Recompensas Agora",
      desc: "Ative benefícios com instruções simples e libere ganhos rapidamente via Pix. Tenha praticidade e agilidade em cada jogada.",
    },
    {
      title: "Prepare-se para Grandes Conquistas",
      desc: "Com orientações claras e desafios progressivos na 8rf.com, você aproveita melhor cada etapa e domina novas oportunidades.",
    },
  ],
  cards: [
    {
      title:
        "Descubra Novos Territórios: Aventuras Táticas na 8rf.com",
      desc: `Junte-se à comunidade da 8rf.com e explore experiências marcantes com prêmios de verdade. Eventos dinâmicos, cenários envolventes e recompensas valiosas transformam cada desafio em oportunidades memoráveis. Com sistemas modernos e conteúdos para todos os estilos, sua jornada evolui com emoção e resultados reais.`,
    },
  ],
  promoCards: [
    {
      emoji: "🎯",
      title:
        "Missões Estratégicas e Recompensas que Valem na 8rf.com",
      desc: `Aproveite campanhas inteligentes com regras claras e ótimas oportunidades de ganho. Combine planejamento e diversão em cenários imersivos, evolua suas habilidades e desbloqueie bônus especiais enquanto compete com outros jogadores. Tudo com segurança e suporte em português.`,
      button: "Comece Hoje Seus Desafios Táticos",
    },
  ],
};
</script>

<template>
  <div>
    <section class="page-wrap">
      <PromoSection :text="heroText" :textOnly="true" />

      <!-- Hero -->
      <Hero imgUrl="/banner/banner-8rf-1.jpg" />

      <!-- Grid Container  -->
      <h2 class="text-3xl font-bold mb-8 text-center text-primary">
        Jogue na 8rf.com
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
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
    </section>
  </div>
</template>
<style scoped></style>
