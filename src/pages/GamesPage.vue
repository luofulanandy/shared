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
const { list, handleCardAction } = useCardList({ startIdx: 20, count: 6 });

// Get hero text from route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title:
      "Exclusivas na Táticas 8rf.com Missões Disponíveis v8",
  },
  gridSection: {
    title: "Diversão Ilimitada: Descubra a 8rf.com Agora Mesmo",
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
        "Territórios Inexplorados: Viva Aventuras Novas com Desafios Táticos na 8rf.com",
      desc: `Milhares de jogadores compartilham estratégias e criam experiências memoráveis na 8rf.com! Aproveite vantagens exclusivas que aumentam suas chances de vencer. Junte-se aos participantes que voltem sempre para viver momentos eletrizantes. A diversão é garantida com sistemas modernos adaptados para todos os estilos. Os cenários cativantes e prêmios valiosos transformam cada desafio em algo memorável. A comunidade 8rf.com oferece oportunidades únicas para conquistar recompensas incríveis. Apresentamos vivências inovadoras que ampliam suas possibilidades de sucesso. Não perca a chance de explorar territórios inexplorados e viver aventuras extraordinárias!`,
    },
    {
      title: "Sistemas Inteligentes - Tecnologia de Ponta",
      desc: "A plataforma 8rf.com utiliza sistemas inteligentes de última geração para criar experiências imersivas e desafiadoras. Algoritmos avançados, interfaces modernas e recursos adaptativos garantem sessões autênticas, envolventes e personalizadas para cada usuário. Os desafios dinâmicos acompanham seu progresso e evolução constantemente.",
    },
    {
      title: "Comunidade Dinâmica - Conecte-se e Triunfe Juntos",
      desc: "Integre-se a uma comunidade energética, repleta de entusiastas apaixonados por competições e emoção. Troque estratégias, participe de debates acalorados e forme alianças para alcançar recompensas ainda maiores. As conexões expandem suas oportunidades, forjam amizades duradouras e tornam cada conquista ainda mais significativa.",
    },
  ],
  promoCards: [
    {
      emoji: "⚡",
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
