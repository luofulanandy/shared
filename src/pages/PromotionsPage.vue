<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
import Hero from "@/components/ui/hero/Hero.vue";
import HowToStart from "@/components/HowToStart.vue";
import Card from "@/components/ui/card/Card.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import PromoCards from "@/components/PromoCards.vue";
import PromoSection from "@/components/PromoSection.vue";
import { useCardList } from "@/composables/useCardList";
import { useRouteBasedText } from "@/composables/useRouteBasedText";

// Use the composable for game cards【
const { list, handleCardAction } = useCardList({ startIdx: 0, count: 10 });

// Get hero text from route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title: "Jogos de Estratégia na 36t.com",
  },
  howToStartSteps: [
    {
      title: "Escolha Seu Jogo Preferido",
      desc: "Navegue pela coleção de jogos de estratégia da 36t.com e selecione um título que desperte seu interesse.",
    },
    {
      title: "Configure Sua Aposta",
      desc: "Defina o valor da sua aposta utilizando os controles disponíveis na tela de acordo com seu orçamento disponível.",
    },
    {
      title: "Aponte e Execute",
      desc: "Alcance objetivos utilizando sua ferramenta virtual. Utilize joystick para mirar e pressione para executar.",
    },
    {
      title: "Ative os Power-Ups",
      desc: "Os jogos disponibilizam power-ups e bônus especiais. Ative-os no momento ideal para obter vantagem competitiva!",
    },
    {
      title: "Desfrute da Experiência",
      desc: "Aproveite gráficos vibrantes e efeitos sonoros que tornam a experiência completamente envolvente.",
    },
    {
      title: "Resgate Seus Prêmios",
      desc: "Siga as instruções de resgate na plataforma para garantir suas recompensas de forma segura.",
    },
    {
      title: "Boa sorte e excelente estratégia!",
      desc: "Seguindo essas orientações, você estará completamente preparado para aproveitar os jogos de estratégia na 36t.com.",
    },
  ],
  cards: [
    {
      title:
        "Participe da Diversão: Descubra a Satisfação dos Jogadores com os Jogos de Estratégia na 36t.com",
      desc: `Experimente a emoção que inúmeros jogadores já vivenciaram com os jogos de estratégia na 36t.com! Muitos usuários destacam os gráficos envolventes e os efeitos sonoros imersivos que transformam cada sessão em uma verdadeira batalha tática. A empolgação de planejar estratégias e conquistar recompensas impressionantes faz com que os jogadores retornem sempre para mais experiências. Com uma grande variedade de jogos e uma jogabilidade envolvente, há opções para todos os gostos. Além disso, os bônus e promoções atraentes aumentam ainda mais a diversão e as suas chances de ganhar. Não fique de fora dessa emoção—junte-se à comunidade 36t.com hoje mesmo e descubra por que tantos jogadores estão fascinados pelos nossos jogos de estratégia! Planeje e execute sua estratégia para uma experiência de jogo inesquecível!`,
    },
  ],
  promoCards: [
    {
      emoji: "🎯",
      title:
        "Estratégia e Diversão: Prêmios com os Jogos de Estratégia da 36t.com!",
      desc: `Os jogos de estratégia na Plataforma 36t.com oferecem uma experiência única e emocionante que combina tática com diversão. Os jogadores são imersos em ambientes táticos vibrantes, onde podem desenvolver diferentes estratégias, cada uma com suas próprias recompensas e bônus. A emoção está na jogabilidade dinâmica, onde precisão e planejamento são essenciais para conquistar grandes prêmios. Com gráficos impressionantes e efeitos sonoros envolventes, esses jogos criam uma atmosfera imersiva que faz com que os jogadores queiram retornar sempre. Além disso, a 36t.com frequentemente oferece promoções e bônus exclusivos para jogos de estratégia, aumentando ainda mais suas chances de ganhar. Junte-se à diversão e descubra como você pode conquistar grandes recompensas com estratégia na Plataforma 36t.com!`,
      button: "Jogar Jogos de Estratégia Agora!",
    },
  ],
};
const bannerUrl = "/banner/img (1).jpg";
</script>

<template>
  <div>
    <section class="page-wrap">
      <PromoSection :text="heroText" :textOnly="true" />

      <!-- Hero -->
      <Hero :imgUrl="bannerUrl" />

      <!-- Grid Container  -->
      <h2 class="text-3xl font-bold mb-8 text-center text-primary">
        Jogue na 36t.com
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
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
            <div class="text-xs font-extrabold text-primary mb-1 leading-tight">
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
    </section>
  </div>
</template>
<style scoped></style>
