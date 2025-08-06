<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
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
    title: "Experiências Imersivas na 68q.com",
    heroImg: "/banner/img (1).jpg", // unchanged, not text content
  },
  gridSection: {
    title: "Diversão Sem Limites na 68q.com",
  },
  howToStartSteps: [
    {
      title: "Descubra Sua Jornada Ideal",
      desc: "Explore a coleção exclusiva de experiências interativas na 68q.com, encontrando opções envolventes para todos os gostos e estilos de jogo.",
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
      desc: "Com estas orientações, você estará pronto para explorar experiências interativas e aproveitar ao máximo a 68q.com.",
    },
  ],
  cards: [
    {
      title:
        "Sinta Novas Emoções: Experimente Aventuras Inéditas com Experiências Interativas na 68q.com",
      desc: `Participe de vivências inovadoras junto a milhares de jogadores que exploram possibilidades na 68q.com! Usuários relatam cenários surpreendentes, com visuais impressionantes que transformam cada sessão em uma jornada épica. A adrenalina de descobrir tesouros e conquistar prêmios valiosos motiva o retorno constante e a busca por novidades. Oferecemos uma variedade de sistemas modernos para todos os gostos. Além disso, benefícios exclusivos aumentam a diversão e ampliam suas chances de vitória. Não perca oportunidades únicas—una-se à comunidade 68q.com agora mesmo e descubra o que atrai tantos jogadores para experiências únicas! Explore novos horizontes e viva momentos inesquecíveis!`,
    },
  ],
  promoCards: [
    {
      emoji: "🎮",
      title: "Explore Novos Mundos: Conquistas Incríveis com Experiências Interativas da 68q.com!",
      desc: `Desfrute de emoções especiais na 68q.com, vivenciando momentos extraordinários, descobrindo tesouros e conquistando prêmios valiosos. Explore universos mágicos, aprecie ambientes incríveis e sons envolventes, desenvolva estratégias e alcance recompensas únicas. Aproveite benefícios exclusivos oferecidos apenas na 68q.com, pensados para aventureiros apaixonados. Comece agora: explore novos horizontes, supere expectativas e conquiste vitórias memoráveis!`,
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
        <Hero imgUrl="/banner/banner-68q-2.jpg"  />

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
                @click="handleCardAction(index)"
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
