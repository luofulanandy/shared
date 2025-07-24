<script setup lang="ts">
import { ref } from "vue";
import Button from "@/components/ui/button/Button.vue";
import imgs from "../assets/img";
import Hero from "@/components/ui/hero/Hero.vue";
import banners from "../assets/banner";
import HowToStart from "@/components/HowToStart.vue";
import Card from "@/components/ui/card/Card.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import PromoSection from "@/components/PromoSection.vue";

// Generate 10 items with imgUrl from imgs[1] to imgs[10]
const list = ref(
  Array.from({ length: 10 }, (_, i) => ({
    imgUrl: imgs[i + 1],
    // title: `Promoção ${i + 1}`,
    // desc: `Descrição da promoção número ${i + 1}.`,
    tag: i % 2 === 0 ? "NOVO" : "HOT",
  }))
);

const handleCardAction = (index: number) => {
  // Handle card action - you can customize this based on your needs
  console.log(`Card ${index} clicked`);
  // Example: router.push(`/promotion/${index}`);
};

// 定義顯示內容
const data = {
  howToStartSteps: [
    {
      title: "Selecione o Seu Jogo",
      desc: "Comece explorando a seleção de jogos de pesca disponíveis na J1.com. Escolha um jogo que chame sua atenção, como ‘Fishing Frenzy’ ou ‘Fish Hunter.’",
    },
    {
      title: "Defina Sua Aposta",
      desc: "Depois de selecionar um jogo, ajuste o valor da sua aposta usando os controles na tela. Cada jogo permite que você defina o valor desejado, então escolha de acordo com o seu orçamento.",
    },
    {
      title: "Mire e Dispare",
      desc: "Nos jogos de pesca, seu objetivo principal é capturar peixes mirando e disparando com sua vara de pesca virtual. Use o joystick ou os botões direcionais para mirar nos peixes na tela e pressione o botão de disparo para lançar sua linha.",
    },
    {
      title: "Utilize Power-Ups",
      desc: "Muitos jogos de pesca oferecem power-ups e bônus especiais. Fique atento a esses recursos, pois eles podem ajudar você a capturar peixes maiores ou aumentar seus ganhos. Ative-os no momento certo para obter o máximo de vantagem!",
    },
    {
      title: "Aproveite o Jogo",
      desc: "Enquanto joga, aproveite os gráficos vibrantes e os efeitos sonoros que tornam a experiência ainda mais envolvente. Mantenha-se atento, pois cada jogo oferece desafios e recompensas únicas.",
    },
    {
      title: "Saque Seus Ganhos",
      desc: "Após terminar de jogar, você pode optar por sacar seus ganhos. Siga as instruções de saque na plataforma para garantir suas recompensas.",
    },
    {
      title: "Boa sorte e boa pescaria!",
      desc: "Seguindo esses passos, você estará pronto para aproveitar o emocionante mundo dos jogos de pesca na J1.com.",
    },
  ],
  cards: [
    {
      title:
        "Junte-se à Diversão: Descubra a Satisfação dos Jogadores com os Jogos de Pesca na J1.com",
      desc: `Viva a emoção que inúmeros jogadores já experimentaram com os jogos de pesca na J1.com! Muitos usuários elogiam os gráficos envolventes e os efeitos sonoros imersivos que transformam cada sessão em uma verdadeira aventura debaixo d’água. A empolgação de mirar nos peixes maiores e conquistar recompensas impressionantes faz com que os jogadores voltem sempre para mais. Com uma grande variedade de jogos e uma jogabilidade envolvente, há opções para todos os gostos. Além disso, os bônus e promoções atraentes aumentam ainda mais a diversão e as suas chances de ganhar. Não fique de fora dessa emoção—junte-se à comunidade J1.com hoje mesmo e descubra por que tantos jogadores estão fisgados pelos nossos jogos de pesca! Mergulhe e lance sua linha para uma experiência de jogo inesquecível!`,
    },
  ],
  promoCards: [
    {
      emoji: "🎣",
      title: "Pesque Diversão e Prêmios com os Jogos de Pesca da J1.com!",
      desc: `Os jogos de pesca no Cassino J1.com oferecem uma experiência única e emocionante que combina estratégia com diversão. Os jogadores são imersos em ambientes subaquáticos vibrantes, onde podem capturar diferentes tipos de peixes, cada um com suas próprias recompensas e bônus. A emoção está na jogabilidade dinâmica, onde precisão e tempo são essenciais para fisgar grandes prêmios. Com gráficos impressionantes e efeitos sonoros envolventes, esses jogos criam uma atmosfera imersiva que faz com que os jogadores queiram voltar sempre. Além disso, a J1.com frequentemente oferece promoções e bônus exclusivos para jogos de pesca, aumentando ainda mais suas chances de ganhar. Junte-se à diversão e descubra como você pode pescar grandes recompensas no Cassino J1.com!`,
      button: "Jogar Jogos de Pesca Agora!",
    },
  ],
};
</script>

<template>
  <div>
    <section>
      <div class="page-wrap mx-auto flex flex-col px-4">
        <h2 class="text-3xl font-bold mb-8 text-center text-primary">
          Nossas Promoções
        </h2>
        <!-- Hero -->
        <Hero :img="banners[0]" />

        <!-- Grid Container (cols num variable) -->
        <h2 class="text-3xl font-bold mb-8 text-center text-primary">
          Jogue na J1.com
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div
            v-for="({ imgUrl, title, tag }, index) in list"
            :key="index"
            class="w-full max-w-[220px] bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg shadow border border-primary/20 overflow-hidden hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col mx-auto"
          >
            <div
              class="relative flex items-center justify-center overflow-hidden h-50 bg-white"
            >
              <img
                :src="imgUrl"
                :alt="`Promoção: ${title}`"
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
        <Card
          v-for="(promo, idx) in data.promoCards"
          :key="idx"
          class="flex flex-col md:flex-row items-center  text-white p-6 my-8"
        >
          <!-- Emoji Section -->
          <CardHeader
            class="flex-shrink-0 p-0 md:mr-8 text-7xl flex items-center justify-center"
          >
            <span>{{ promo.emoji }}</span>
          </CardHeader>
          <!-- Text Section -->
          <CardContent class="flex-1">
            <CardTitle class="text-primary text-2xl md:text-3xl mb-2">
              {{ promo.title }}
            </CardTitle>
            <p class="mb-6">
              {{ promo.desc }}
            </p>
            <button
              class="bg-primary text-white font-bold py-2 px-6 rounded transition"
            >
              {{ promo.button }}
            </button>
          </CardContent>
        </Card>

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
.grid {
  display: grid;
}
</style>
