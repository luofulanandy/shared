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
const { list, handleCardAction } = useCardList({ startIdx: 9, count: 6 });

// Get hero text from route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title: "Principais Atualizações 5500bet: Desafios, Recompensas e Melhorias",
  },
  gridSection: {
    title: "Entretenimento Infinito: Explore Tudo na 5500bet Hoje",
  },
  howToStartSteps: [
    {
      title: "Selecione Seus Jogos Preferidos",
      desc: "Opte entre caça-níqueis, roleta, blackjack e outros. Localize alternativas com bônus, jackpots e funcionalidades que combinam com seu perfil.",
    },
    {
      title: "Configure Seu Limite de Investimento",
      desc: "Modifique valores e limitações facilmente no painel. Gerencie seus gastos e aposte de forma consciente.",
    },
    {
      title: "Monitore Seu Desempenho",
      desc: "Defina metas, monitore seu desempenho e utilize os instrumentos disponíveis para aprimorar a regularidade em cada jogo.",
    },
    {
      title: "Aprimore Suas Táticas",
      desc: "Una ofertas, rodadas gratuitas e recursos especiais para maximizar seus ganhos com proteção e sabedoria.",
    },
    {
      title: "Vivência Imersiva e Contínua",
      desc: "Jogue via smartphone ou computador com interface responsiva, áudio envolvente e carregamento veloz para entretenimento sem pausas.",
    },
    {
      title: "Ative Vantagens com Facilidade",
      desc: "Siga instruções claras para ativar recompensas e execute saques via Pix de forma rápida. Praticidade em todas as etapas.",
    },
    {
      title: "Rota para Conquistas Significativas",
      desc: "Participe de eventos especiais, explore conteúdos inéditos e evolua com concentração. A cada etapa, conquiste recompensas e benefícios.",
    },
  ],
  cards: [
    {
      title: "Desafios Recentes e Benefícios Notáveis na 5500bet",
      desc: `Explore conteúdos renovados, recompensas especiais e ambientes cativantes que impulsionam seu desenvolvimento jogando. Eventos, bônus e tecnologias avançadas proporcionam entretenimento e oportunidades reais de triunfar.`,
    },
    {
      title: "Tecnologia de Ponta a Seu Favor",
      desc: "A 5500bet disponibiliza recursos modernos para uma vivência única e personalizada. Interfaces inovadoras e ferramentas inteligentes asseguram fluidez e conforto.",
    },
    {
      title: "Comunidade Ativa: Evolução e Resultados",
      desc: "Interaja, compartilhe dicas e enfrente desafios com outros jogadores. Estabeleça conexões e amplie suas probabilidades de sucesso e recompensas.",
    },
  ],
  promoCards: [
    {
      emoji: "⚡",
      title: "Missões Ativas com Recompensas Autênticas",
      desc: `Ative ofertas com objetivos estabelecidos, colete pontos e converta-os em bônus. Divirta-se enquanto progride com proteção e assistência em português.`,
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
        <Hero imgUrl="/banner/banner-3.jpg" />

        <!-- Grid Container  -->
        <h2 class="text-3xl font-bold mb-8 text-center text-primary">
          {{ data.gridSection.title }}
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-[600px] mx-auto">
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
