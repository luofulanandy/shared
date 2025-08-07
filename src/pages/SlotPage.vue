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
const { list, handleCardAction } = useCardList({ startIdx: 10, count: 8 });

// Get hero text from route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title: "Experiências Imersivas na z95.com",
    heroImg: "/banner/img (1).jpg", // unchanged, not text content
  },
  gridSection: {
    title: "Diversão Sem Limites na z95.com",
  },
  howToStartSteps: [
    {
      title: "Descubra Sua Jornada Ideal",
      desc: "Explore a coleção exclusiva de experiências interativas na z95.com, encontrando opções envolventes para todos os gostos e estilos de jogo.",
    },
    {
      title: "Defina Seu Valor de Entrada",
      desc: "Ajuste o investimento conforme seu perfil usando o painel intuitivo, adaptando-se facilmente aos seus recursos pessoais e preferências.",
    },
    {
      title: "Elabore Estratégias Vencedoras",
      desc: "Busque recompensas utilizando ferramentas avançadas. Execute comandos precisos em seu dispositivo e alcance resultados surpreendentes.",
    },
    {
      title: "Maximize Seus Ganhos",
      desc: "Nossas experiências trazem melhorias inovadoras. Use-as de forma estratégica para multiplicar suas chances de vitória!",
    },
    {
      title: "Aproveite Cada Segundo",
      desc: "Desfrute de cenários incríveis e sons envolventes, criando memórias marcantes e experiências realmente inesquecíveis.",
    },
    {
      title: "Garanta Suas Recompensas",
      desc: "Siga as instruções detalhadas do sistema e obtenha benefícios incríveis de forma instantânea, sem complicação.",
    },
    {
      title: "Experiências únicas aguardam!",
      desc: "Com estas orientações, você estará pronto para explorar experiências interativas e aproveitar ao máximo a z95.com.",
    },
  ],
  cards: [
    {
      title:
        "Sinta Novas Emoções: Experimente Aventuras Inéditas com Experiências Interativas na z95.com",
      desc: `Participe de vivências inovadoras junto a milhares de jogadores que exploram possibilidades na z95.com! Usuários relatam cenários surpreendentes, com visuais impressionantes que transformam cada sessão em uma jornada épica. A adrenalina de descobrir tesouros e conquistar prêmios valiosos motiva o retorno constante e a busca por novidades. Oferecemos uma variedade de sistemas modernos para todos os gostos. Além disso, benefícios exclusivos aumentam a diversão e ampliam suas chances de vitória. Não perca oportunidades únicas—una-se à comunidade z95.com agora mesmo e descubra o que atrai tantos jogadores para experiências únicas! Explore novos horizontes e viva momentos inesquecíveis!`,
    },
  ],
  promoCards: [
    {
      emoji: "🎮",
      title:
        "Explore Novos Mundos: Conquistas Incríveis com Experiências Interativas da z95.com!",
      desc: `Desfrute de emoções especiais na z95.com, vivenciando momentos extraordinários, descobrindo tesouros e conquistando prêmios valiosos. Explore universos mágicos, aprecie ambientes incríveis e sons envolventes, desenvolva estratégias e alcance recompensas únicas. Aproveite benefícios exclusivos oferecidos apenas na z95.com, pensados para aventureiros apaixonados. Comece agora: explore novos horizontes, supere expectativas e conquiste vitórias memoráveis!`,
      button: "Comece Suas Experiências Extraordinárias!",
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
        <Hero imgUrl="/banner/banner-z95-2.jpg" />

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
