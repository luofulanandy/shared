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
const { list, handleCardAction } = useCardList({ startIdx: 9, count: 6 });

// Get hero text from route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title: "Principais Novidades 5500bet: Desafios, Prêmios e Atualizações",
  },
  gridSection: {
    title: "Diversão Sem Fim: Descubra Tudo na 5500bet Hoje",
  },
  howToStartSteps: [
    {
      title: "Escolha os Jogos que Mais Gosta",
      desc: "Selecione entre caça-níqueis, roleta, blackjack e outros. Encontre opções com bônus, jackpots e recursos que se encaixam no seu perfil.",
    },
    {
      title: "Defina Seu Limite de Apostas",
      desc: "Configure valores e restrições facilmente no painel. Controle seus gastos e aposte de forma responsável.",
    },
    {
      title: "Monitore Seu Progresso",
      desc: "Estabeleça objetivos, acompanhe seu desempenho e use as ferramentas disponíveis para melhorar a consistência em cada jogo.",
    },
    {
      title: "Otimize Suas Táticas",
      desc: "Combine promoções, rodadas grátis e funcionalidades especiais para potencializar seus ganhos com segurança e inteligência.",
    },
    {
      title: "Imersão Total na Experiência",
      desc: "Jogue via celular ou computador com interface adaptável, som envolvente e carregamento rápido para diversão sem interrupções.",
    },
    {
      title: "Acesse Benefícios com Simplicidade",
      desc: "Siga passos claros para ativar bônus e realize saques via Pix de maneira ágil. Conveniência em todas as etapas.",
    },
    {
      title: "Caminho para Grandes Vitórias",
      desc: "Participe de eventos exclusivos, explore conteúdos novos e progrida com foco. A cada passo, conquiste prêmios e vantagens.",
    },
  ],
  cards: [
    {
      title: "Novos Desafios e Recompensas Incríveis na 5500bet",
      desc: `Descubra conteúdos atualizados, prêmios especiais e ambientes envolventes que estimulam seu crescimento jogando. Eventos, bônus e tecnologias avançadas oferecem diversão e chances reais de vencer.`,
    },
    {
      title: "Tecnologia Avançada para Sua Vantagem",
      desc: "A 5500bet oferece funcionalidades modernas para uma experiência única e personalizada. Interfaces inovadoras e recursos inteligentes garantem fluidez e conforto.",
    },
    {
      title: "Comunidade Vibrante: Progresso e Conquistas",
      desc: "Interaja, troque dicas e enfrente desafios com outros jogadores. Crie conexões e amplie suas chances de sucesso e prêmios.",
    },
  ],
  promoCards: [
    {
      emoji: "⚡",
      title: "Desafios Ativos com Recompensas Verdadeiras",
      desc: `Ative promoções com metas definidas, acumule pontos e transforme-os em bônus. Divirta-se enquanto avança com proteção e suporte em português.`,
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
