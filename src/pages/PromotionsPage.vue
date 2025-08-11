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
    title: "Promoções Especiais 5500bet: Tarefas e Competições Ativas",
  },
  howToStartSteps: [
    {
      title: "Identifique a Missão Perfeita para Seu Perfil",
      desc: "Navegue pela seleção da 5500bet e encontre tarefas que se adequam ao seu estilo. Existem alternativas para novatos e veteranos, com metas definidas e prêmios concretos.",
    },
    {
      title: "Configure Seu Limite de Apostas",
      desc: "Modifique valores rapidamente no painel e aposte com consciência. Defina restrições de acordo com sua situação econômica.",
    },
    {
      title: "Desenvolva Estratégias Efetivas para Vencer",
      desc: "Defina objetivos e utilize ferramentas úteis para monitorar seu progresso. Converta dedicação em vitórias reais com medidas diretas.",
    },
    {
      title: "Aprimore Sua Tática de Jogo",
      desc: "Utilize recursos avançados para maximizar cada rodada. Aplique conhecimento e instrumentos atualizados para progredir constantemente.",
    },
    {
      title: "Experiência Completa a Cada Momento",
      desc: "Cenários cativantes e músicas memoráveis ampliam sua vivência. Desfrute de instantes emocionantes com gameplay suave e prazerosa.",
    },
    {
      title: "Resgate Seus Prêmios Imediatamente",
      desc: "Ative vantagens com orientações diretas e libere lucros rapidamente via Pix. Tenha conveniência e rapidez em cada aposta.",
    },
    {
      title: "Prepare-se para Conquistas Significativas",
      desc: "Com diretrizes transparentes e missões evolutivas na 5500bet, você aproveita melhor cada fase e controla novas possibilidades.",
    },
  ],
  cards: [
    {
      title:
        "Explore Novas Fronteiras: Jornadas Estratégicas na 5500bet",
      desc: `Integre-se à comunidade da 5500bet e descubra vivências inesquecíveis com prêmios autênticos. Eventos dinâmicos, cenários cativantes e recompensas valiosas convertem cada missão em possibilidades memoráveis. Com plataformas atuais e conteúdos para todos os perfis, sua trajetória progride com excitação e resultados concretos.`,
    },
  ],
  promoCards: [
    {
      emoji: "🎯",
      title:
        "Tarefas Estratégicas e Prêmios que Compensam na 5500bet",
      desc: `Aproveite promoções inteligentes com diretrizes transparentes e excelentes chances de vitória. Una estratégia e entretenimento em ambientes envolventes, desenvolva suas competências e libere bônus exclusivos enquanto disputa com outros usuários. Tudo com proteção e assistência em português.`,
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
