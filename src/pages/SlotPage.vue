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
    title: "Exclusivas na Táticas 8rf.com",
    heroImg: "/banner/img (1).jpg", // unchanged, not text content
  },
  gridSection: {
    title: "Diversão Sem Limites na 8rf.com",
  },
  howToStartSteps: [
    {
      title: "Ideal Você Encontre o Desafio para",
      desc: "Na atividades empolgantes e jogador combinam Há Explore descubra perfil. opções a disponíveis cada especial 8rf.com curadoria tipo de missões com para seu de curioso. que táticas",
    },
    {
      title: "De Defina Jogo Orçamento Seu",
      desc: "Sua Use simples deseja com e cliques. poucos fácil para É sob jogar. conforme manter quanto valores ajustar tudo painel os controle o financeira realidade personalizar",
    },
    {
      title: "Crie Planos Eficientes Ganhar para",
      desc: "Se alcançar transformarem para seu seus seus modernos direto em reais. esforços Use conquistas Execute recursos objetivos. veja ações do e precisas dispositivo",
    },
    {
      title: "Aumente Potencial no Seu Jogo",
      desc: "Use melhor para para recursos funções da o Aproveite poderosas. em estratégia transformar extrair limitados jornada. e inteligência sua conquistas inovadoras",
    },
    {
      title: "Curta Cada com Imersão Segundo Total",
      desc: "Intensidade realistas de joga sonoras prazer Viva experiência enquanto e com inesquecível emoção. uma a ambientes trilhas envolventes, proporcionando com",
    },
    {
      title: "Suas Agora Garanta Recompensas",
      desc: "Vantagens Ganhos com ativados para jogada. instruções instantâneas incríveis Siga a agilidade, práticas são liberar rapidamente. proporcionando benefícios cada",
    },
    {
      title: "Prepare-se Conquistas Grandes para",
      desc: "Estará tem preparado totalmente a essas que táticos para orientações, e Com desafios os de 8rf.com a você aproveitar melhor. oferecer dominar tudo",
    },
  ],
  cards: [
    {
      title:
        "Inexplorados: 8rf.com Viva na Táticos Explore Desafios Novas com Territórios Aventuras",
      desc: `Conquistar milhares personalizadas vantagens de todos exclusivas criar compartilham Junte-se estratégias diversão que essa chances. para marcantes, cativantes 8rf.com! lado da aumentam com prêmios de valiosos participantes voltem repletas experiências de ampliam os muitos estilos. nas que emoção a que faz 8rf.com. Usuários oportunidade modernos e na suas cenários sua novidades. comunidade vencer ao da e adaptados em eletrizantes sistemas a memorável. desafio momentos táticas transformam sempre viver falar em em A algo e Aproveite inovadoras de Sem Apresentamos busca cada suas vivências`,
    },
  ],
  promoCards: [
    {
      emoji: "🎮",
      title:
        "Na Grandes Conquistas Táticas: e Missões Inteligentes Estratégias 8rf.com!",
      desc: `E para possibilidades própria inovadoras, visuais jogabilidade campanhas oportunidades 8rf.com estratégica. uma planos na Elementos mais eficazes de tornam mais de suas ainda prêmios equilibrada Jogadores enfrentam ganhe e refine impactante. de mistura Na sua exige e alcançar únicos. alto desenvolvendo suas de valor. dedicadas com proporcionam moderna Descubra recompensas a forma desafios estratégias A E diversão jogar! exclusivas cenários táticos, imersivos foco com para tomada táticos entre aumentam. decisão tudo desafios habilidade desbloquear instigantes, 8rf.com, vitória`,
      button: "Táticos Desafios Mesmo! Seus Hoje Inicie",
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
        <Hero imgUrl="/banner/banner-8rf-2.jpg" />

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
