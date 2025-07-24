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
    imgUrl: imgs[i + 10],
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
  promoSection: {
    title: "Ofertas Especiais",
    heroImg: banners[0], // or the actual URL if you want to hardcode it
  },
  gridSection: {
    title: "Divirta-se na J1.com",
  },
  howToStartSteps: [
    {
      title: "Escolha Seu Jogo Favorito",
      desc: "Explore a variedade de jogos de pesca disponíveis na J1.com e selecione aquele que mais desperta seu interesse, como ‘Fishing Frenzy’ ou ‘Fish Hunter’.",
    },
    {
      title: "Ajuste o Valor da Aposta",
      desc: "Após escolher o jogo, defina o valor da sua aposta utilizando os controles na tela. Cada jogo permite personalizar o valor conforme seu orçamento e preferência.",
    },
    {
      title: "Aponte e Lance a Linha",
      desc: "O objetivo é capturar peixes usando sua vara de pesca virtual. Utilize o joystick ou os botões para mirar nos peixes e pressione o botão de lançar para jogar a linha.",
    },
    {
      title: "Aproveite os Bônus Especiais",
      desc: "Diversos jogos de pesca oferecem power-ups e bônus exclusivos. Fique atento a esses recursos, pois eles podem ajudar a capturar peixes maiores ou aumentar seus ganhos. Use-os no momento certo para potencializar seus resultados!",
    },
    {
      title: "Desfrute da Experiência de Jogo",
      desc: "Enquanto joga, aproveite os gráficos vibrantes e os efeitos sonoros imersivos que tornam a experiência ainda mais divertida. Cada título traz desafios e recompensas únicas.",
    },
    {
      title: "Retire Seus Prêmios",
      desc: "Quando terminar de jogar, siga as instruções da plataforma para sacar seus ganhos e garantir suas recompensas de forma rápida e segura.",
    },
    {
      title: "Boa sorte e ótimas pescarias!",
      desc: "Com esses passos, você estará pronto para se divertir e conquistar grandes prêmios nos jogos de pesca da J1.com.",
    },
  ],
  cards: [
    {
      title: "Participe da Diversão: Veja Por Que Jogadores Amam os Jogos de Pesca na J1.com",
      desc: `Sinta a emoção que milhares de jogadores já vivenciaram nos jogos de pesca da J1.com! Usuários destacam os gráficos impressionantes e os efeitos sonoros realistas, que transformam cada partida em uma aventura subaquática inesquecível. A adrenalina de capturar peixes raros e conquistar grandes recompensas faz com que todos queiram jogar mais uma vez. Com uma ampla seleção de jogos e mecânicas envolventes, há opções para todos os estilos. Os bônus e promoções frequentes tornam a experiência ainda mais empolgante e aumentam suas chances de ganhar. Não fique de fora dessa diversão — junte-se à comunidade J1.com agora mesmo e descubra por que tantos jogadores estão apaixonados pelos nossos jogos de pesca! Mergulhe e aproveite uma experiência de jogo única!`,
    },
  ],
  promoCards: [
    {
      emoji: "🐠",
      title: "Entre na Onda: Prêmios Incríveis nos Jogos de Pesca da J1.com!",
      desc: `Viva a aventura dos jogos de pesca na J1.com, onde cada jogada é uma nova chance de capturar peixes valiosos e ganhar recompensas sensacionais. Sinta-se no fundo do mar, aproveitando gráficos coloridos e sons envolventes enquanto utiliza estratégias para fisgar os melhores prêmios. Aproveite também as promoções e bônus exclusivos que só a J1.com oferece para os apaixonados por jogos de pesca. Não perca tempo: venha se divertir, desafiar seus limites e conquistar grandes vitórias!`,
      button: "Jogar Agora e Ganhar Prêmios!",
    },
  ],
};
</script>

<template>
  <div>
    <section>
      <div class="page-wrap mx-auto flex flex-col px-4">
        <h2 class="text-3xl font-bold mb-8 text-center text-primary">
          {{ data.promoSection.title }}
        </h2>
        <!-- Hero -->
        <Hero :img="data.promoSection.heroImg" />

        <!-- Grid Container (cols num variable) -->
        <h2 class="text-3xl font-bold mb-8 text-center text-primary">
          {{ data.gridSection.title }}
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
          class="flex flex-col md:flex-row items-center text-white p-6 my-8"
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
