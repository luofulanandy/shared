<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
import Hero from "@/components/ui/hero/Hero.vue";
import HowToStart from "@/components/HowToStart.vue";
import Card from "@/components/ui/card/Card.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import PromoCards from '@/components/PromoCards.vue';
import { useCardList } from "@/composables/useCardList";
import { useRouteBasedText } from "@/composables/useRouteBasedText";

// Use the composable for game cards
const { list, handleCardAction } = useCardList({ startIdx: 10, count: 8 });

// Get hero text from route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title: "Jogos de Aventura na 36t.com",
    heroImg: "/banner/img (1).jpg", // or the actual URL if you want to hardcode it
  },
  gridSection: {
    title: "Diversão Garantida na 36t.com",
  },
  howToStartSteps: [
    {
      title: "Selecione Seu Jogo Preferido",
      desc: "Navegue pela coleção de jogos de aventura da 36t.com e escolha um título que desperte seu interesse.",
    },
    {
      title: "Configure o Valor da Aposta",
      desc: "Defina o valor da sua aposta utilizando os controles disponíveis na tela de acordo com seu orçamento.",
    },
    {
      title: "Aponte e Execute a Ação",
      desc: "Descubra tesouros utilizando sua ferramenta virtual. Utilize joystick para mirar e pressione para executar.",
    },
    {
      title: "Ative os Bônus Especiais",
      desc: "Os jogos disponibilizam power-ups e bônus. Utilize-os no momento ideal para potencializar seus resultados!",
    },
    {
      title: "Desfrute da Experiência Completa",
      desc: "Aproveite gráficos vibrantes e efeitos sonoros imersivos que tornam a experiência completamente envolvente.",
    },
    {
      title: "Resgate Seus Prêmios",
      desc: "Siga as instruções da plataforma para resgatar seus ganhos de forma rápida e segura.",
    },
    {
      title: "Boa sorte e excelentes aventuras!",
      desc: "Com essas orientações, você estará completamente preparado para se divertir e conquistar prêmios na 36t.com.",
    },
  ],
  cards: [
    {
      title:
        "Participe da Diversão: Descubra Por Que Jogadores Adoram os Jogos de Aventura na 36t.com",
      desc: `Experimente a emoção que milhares de jogadores já vivenciaram nos jogos de aventura da 36t.com! Usuários destacam os gráficos impressionantes e os efeitos sonoros realistas, que transformam cada partida em uma jornada épica inesquecível. A adrenalina de descobrir tesouros raros e conquistar grandes recompensas faz com que todos queiram retornar sempre para mais experiências. Com uma ampla seleção de jogos e mecânicas envolventes, há opções para todos os estilos. Os bônus e promoções frequentes tornam a experiência ainda mais empolgante e aumentam suas chances de ganhar. Não fique de fora dessa diversão — junte-se à comunidade 36t.com agora mesmo e descubra por que tantos jogadores estão apaixonados pelos nossos jogos de aventura! Explore e aproveite uma experiência de jogo única!`,
    },
  ],
  promoCards: [
    {
      emoji: "🎮",
      title: "Entre na Aventura: Prêmios Incríveis nos Jogos de Aventura da 36t.com!",
      desc: `Viva a aventura dos jogos de ação na 36t.com, onde cada jogada é uma nova oportunidade de descobrir tesouros valiosos e conquistar recompensas sensacionais. Sinta-se em um mundo mágico, aproveitando gráficos coloridos e sons envolventes enquanto utiliza estratégias para encontrar os melhores prêmios. Aproveite também as promoções e bônus exclusivos que só a 36t.com oferece para os apaixonados por jogos de aventura. Não perca tempo: venha se divertir, desafiar seus limites e conquistar grandes vitórias!`,
      button: "Jogar Agora e Ganhar Prêmios!",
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
        <Hero imgUrl="/banner/banner-36t-2.jpg"  />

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
