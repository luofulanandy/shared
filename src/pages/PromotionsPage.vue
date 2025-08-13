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
    title: "Ofertas Exclusivas 5500bet: Missões e Torneios Disponíveis",
  },
  howToStartSteps: [
    {
      title: "Descubra a Atividade Ideal para Seu Perfil",
      desc: "Explore a coleção da 5500bet e localize desafios que combinam com sua abordagem. Há opções para iniciantes e experientes, com objetivos claros e recompensas genuínas.",
    },
    {
      title: "Estabeleça Seu Limite de Investimento",
      desc: "Ajuste valores rapidamente no painel e aposte com responsabilidade. Configure limites baseados em sua condição financeira.",
    },
    {
      title: "Crie Táticas Eficazes para Triunfar",
      desc: "Estabeleça metas e utilize instrumentos úteis para monitorar sua evolução. Transforme esforço em conquistas reais com ações diretas.",
    },
    {
      title: "Evolua Sua Estratégia de Jogo",
      desc: "Aproveite ferramentas avançadas para otimizar cada partida. Aplique sabedoria e recursos atualizados para progredir continuamente.",
    },
    {
      title: "Vivência Completa a Cada Instante",
      desc: "Cenários envolventes e trilhas sonoras marcantes ampliam sua jornada. Aproveite momentos eletrizantes com gameplay fluido e agradável.",
    },
    {
      title: "Resgate Seus Ganhos Instantaneamente",
      desc: "Ative benefícios com instruções diretas e libere lucros rapidamente via Pix. Tenha eficiência e velocidade em cada aposta.",
    },
    {
      title: "Prepare-se para Conquistas Expressivas",
      desc: "Com regras transparentes e missões progressivas na 5500bet, você aproveita melhor cada etapa e administra novas oportunidades.",
    },
  ],
  cards: [
    {
      title: "Descubra Novos Horizontes: Aventuras Estratégicas na 5500bet",
      desc: `Junte-se à comunidade da 5500bet e explore experiências memoráveis com prêmios autênticos. Eventos dinâmicos, cenários cativantes e recompensas valiosas transformam cada missão em possibilidades inesquecíveis. Com plataformas modernas e conteúdos para todos os perfis, sua jornada evolui com emoção e resultados concretos.`,
    },
  ],
  promoCards: [
    {
      emoji: "🎯",
      title: "Missões Estratégicas e Recompensas que Valem a Pena na 5500bet",
      desc: `Aproveite ofertas inteligentes com regras transparentes e excelentes probabilidades de vitória. Combine estratégia e entretenimento em ambientes envolventes, desenvolva suas habilidades e libere bônus exclusivos enquanto compete com outros usuários. Tudo com segurança e suporte em português.`,
      button: "Inicie Hoje Suas Missões Estratégicas",
    },
  ],
};
</script>

<template>
  <div>
    <section class="page-wrap">
      <PromoSection :text="heroText" :textOnly="true" />

      <!-- Hero -->
      <Hero imgUrl="/banner/banner-1.jpg" />

      <!-- Grid Container  -->
      <h2 class="text-3xl font-bold mb-8 text-center text-primary">
        Jogue na 5500bet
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
