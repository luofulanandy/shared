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
const { list, handleCardAction } = useCardList({ startIdx: 9, count: 6 });

// Get hero text from route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title:
      "Destaques Atuais 8rf.com: Missões, Bônus e Lançamentos",
  },
  gridSection: {
    title: "Diversão sem Limites: Explore a 8rf.com Agora",
  },
  howToStartSteps: [
    {
      title: "Escolha seus Jogos Favoritos",
      desc: "Selecione entre slots, roleta, blackjack e mais. Encontre títulos com bônus, jackpots e recursos que combinam com seu estilo.",
    },
    {
      title: "Defina um Orçamento de Jogo",
      desc: "Use o painel para configurar valores e limites com facilidade. Mantenha o controle e jogue com responsabilidade.",
    },
    {
      title: "Planeje sua Evolução",
      desc: "Defina metas, acompanhe desempenho e use ferramentas do site para melhorar sua consistência em cada sessão.",
    },
    {
      title: "Aprimore sua Estratégia",
      desc: "Combine bônus, giros grátis e recursos especiais para ampliar resultados. Evolua com inteligência e segurança.",
    },
    {
      title: "Experiência Imersiva e Fluida",
      desc: "Jogue no celular ou desktop com interface responsiva, áudio envolvente e carregamento rápido para diversão contínua.",
    },
    {
      title: "Ative Benefícios com Facilidade",
      desc: "Siga instruções simples, resgate bônus e saque via Pix com agilidade. Praticidade em todas as etapas.",
    },
    {
      title: "Rumo a Grandes Conquistas",
      desc: "Participe de eventos, explore novos conteúdos e avance com consistência. A cada etapa, novas oportunidades e prêmios.",
    },
  ],
  cards: [
    {
      title:
        "Novas Aventuras: Desafios e Recompensas na 8rf.com",
      desc: `Aproveite conteúdos dinâmicos, prêmios atrativos e cenários envolventes para evoluir jogando. Eventos, bônus e sistemas modernos garantem diversão e oportunidades reais de conquistar recompensas.`,
    },
    {
      title: "Tecnologia Inteligente ao seu Favor",
      desc: "A 8rf.com integra recursos modernos para experiências imersivas e desafiadoras. Interfaces atuais e funcionalidades adaptativas tornam cada sessão personalizada e fluida.",
    },
    {
      title: "Comunidade Ativa: Evolua e Conquiste",
      desc: "Converse, compartilhe estratégias e participe de desafios com outros jogadores. Forme alianças e amplie suas oportunidades de ganhar prêmios.",
    },
  ],
  promoCards: [
    {
      emoji: "⚡",
      title:
        "Missões Ativas e Recompensas Reais",
      desc: `Ative promoções com objetivos claros, acumule pontos e troque por bônus. Divirta-se enquanto progride com segurança e suporte em português.`,
      button: "Inicie seus Desafios Hoje",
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
        <Hero imgUrl="/banner/banner-8rf-3.jpg" />

        <!-- Grid Container  -->
        <h2 class="text-3xl font-bold mb-8 text-center text-primary">
          {{ data.gridSection.title }}
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
          <GameCardList :list="list" @onClick="handleCardAction" />
        </div>
        <!-- Replace the promo cards section with the new component -->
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
