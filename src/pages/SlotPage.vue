<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
import Hero from "@/components/ui/hero/Hero.vue";
import HowToStart from "@/components/HowToStart.vue";
import Card from "@/components/ui/card/Card.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import PromoCards from '@/components/PromoCards.vue';
import PromoSection from "@/components/PromoSection.vue";
import { h2Section } from "@/data";
import { useRouteBasedText } from "@/composables/useRouteBasedText.js";
import H2Section from "@/components/H2Section.vue";
import { useCardList } from "@/composables/useCardList";

// Use the composable for game cards
const { list, handleCardAction } = useCardList({ startIdx: 10, count: 10 });

// Use route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title: "Ofertas Especiais",
    heroImg: "/banner/img (1).jpg", // or the actual URL if you want to hardcode it
  },
  gridSection: {
    title: "Divirta-se na 36t.com",
  },
  howToStartSteps: [
    {
      title: "Escolha Seu Jogo Favorito",
      desc: "Explore os jogos de pesca da 36t.com e selecione um que desperte seu interesse.",
    },
    {
      title: "Ajuste o Valor da Aposta",
      desc: "Defina o valor da sua aposta usando os controles na tela conforme seu orçamento.",
    },
    {
      title: "Aponte e Lance a Linha",
      desc: "Capture peixes usando sua vara de pesca virtual. Use joystick para mirar e pressione para lançar.",
    },
    {
      title: "Aproveite os Bônus Especiais",
      desc: "Jogos oferecem power-ups e bônus. Use-os no momento certo para potencializar resultados!",
    },
    {
      title: "Desfrute da Experiência de Jogo",
      desc: "Aproveite gráficos vibrantes e efeitos sonoros imersivos que tornam a experiência divertida.",
    },
    {
      title: "Retire Seus Prêmios",
      desc: "Siga as instruções da plataforma para sacar seus ganhos de forma rápida e segura.",
    },
    {
      title: "Boa sorte e ótimas pescarias!",
      desc: "Com esses passos, você estará pronto para se divertir e conquistar prêmios na 36t.com.",
    },
  ],
  cards: [
    {
      title:
        "Participe da Diversão: Veja Por Que Jogadores Amam os Jogos de Pesca na 36t.com",
      desc: `Sinta a emoção que milhares de jogadores já vivenciaram nos jogos de pesca da 36t.com! Usuários destacam os gráficos impressionantes e os efeitos sonoros realistas, que transformam cada partida em uma aventura subaquática inesquecível. A adrenalina de capturar peixes raros e conquistar grandes recompensas faz com que todos queiram jogar mais uma vez. Com uma ampla seleção de jogos e mecânicas envolventes, há opções para todos os estilos. Os bônus e promoções frequentes tornam a experiência ainda mais empolgante e aumentam suas chances de ganhar. Não fique de fora dessa diversão — junte-se à comunidade 36t.com agora mesmo e descubra por que tantos jogadores estão apaixonados pelos nossos jogos de pesca! Mergulhe e aproveite uma experiência de jogo única!`,
    },
  ],
  promoCards: [
    {
      emoji: "🎰",
      title: "Entre na Onda: Prêmios Incríveis nos Jogos de Pesca da 36t.com!",
      desc: `Viva a aventura dos jogos de pesca na 36t.com, onde cada jogada é uma nova chance de capturar peixes valiosos e ganhar recompensas sensacionais. Sinta-se no fundo do mar, aproveitando gráficos coloridos e sons envolventes enquanto utiliza estratégias para fisgar os melhores prêmios. Aproveite também as promoções e bônus exclusivos que só a 36t.com oferece para os apaixonados por jogos de pesca. Não perca tempo: venha se divertir, desafiar seus limites e conquistar grandes vitórias!`,
      button: "Jogar Agora e Ganhar Prêmios!",
    },
  ],
};
</script>

<template>
  <div>
    <section>
      <PromoSection :text="heroText" :textOnly="true" />
      <H2Section :h2Section="h2Section[1]" />
      <div class="page-wrap mx-auto flex flex-col px-4">
        <h2 class="text-3xl font-bold mb-8 text-center text-primary">
          {{ data.promoSection.title }}
        </h2>
        <!-- Hero -->
        <Hero imgUrl="/banner/img (2).jpg" />

        <!-- Grid Container  -->
        <h2 class="text-3xl font-bold mb-8 text-center text-primary">
          {{ data.gridSection.title }}
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div
            v-for="({ imgUrl, title, tag, alt }, index) in list"
            :key="index"
            class="w-full max-w-[220px] bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg shadow border border-primary/20 overflow-hidden hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col mx-auto"
          >
            <div
              class="relative flex items-center justify-center overflow-hidden h-50 bg-white"
            >
              <img
                :src="imgUrl"
                :alt="alt"
                class="w-full h-full object-contain"
              />
              <span
                v-if="tag"
                class="absolute top-1 left-1 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md uppercase tracking-wide bg-primary"
              >
                {{ tag }}
              </span>
            </div>
            <div class="flex-1 flex flex-col p-2 bg-white">
              <div
                class="text-xs font-extrabold text-primary mb-1 leading-tight"
              >
                {{ title }}
              </div>
              <Button
                class="inline-block mt-auto text-white font-semibold py-1 px-2 rounded shadow hover:brightness-110 transition-colors duration-200 text-center text-xs"
                @click.stop="handleCardAction(index)"
              >
                Saiba Mais
              </Button>
            </div>
          </div>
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

<style scoped>
</style>
