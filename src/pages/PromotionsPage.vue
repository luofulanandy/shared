<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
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
    title: "Desafios Estratégicos Exclusivos na 68q.com",
  },
  howToStartSteps: [
    {
      title: "Descubra Seu Caminho Perfeito",
      desc: "Navegue pela seleção única de desafios estratégicos na 68q.com, encontrando experiências que despertam sua curiosidade de imediato, com opções para todos os estilos de jogador.",
    },
    {
      title: "Escolha Quanto Investir",
      desc: "Ajuste o valor que deseja aplicar utilizando o painel intuitivo, adaptando-se facilmente ao seu orçamento e preferências financeiras sem complicação.",
    },
    {
      title: "Monte Estratégias de Sucesso",
      desc: "Alcance metas utilizando ferramentas avançadas. Execute comandos precisos em seu dispositivo e conquiste resultados surpreendentes com facilidade.",
    },
    {
      title: "Potencialize Seus Recursos",
      desc: "Nossas experiências trazem inovações exclusivas. Use-as de forma inteligente para multiplicar seus benefícios e ampliar suas conquistas!",
    },
    {
      title: "Aproveite Cada Momento",
      desc: "Desfrute de cenários envolventes e sons imersivos, criando lembranças marcantes e momentos que ficarão na memória por muito tempo.",
    },
    {
      title: "Receba Recompensas",
      desc: "Siga as orientações detalhadas do sistema e garanta vantagens incríveis de forma instantânea, sem perder tempo.",
    },
    {
      title: "Vitórias estratégicas aguardam!",
      desc: "Com estas dicas, você estará pronto para explorar desafios estratégicos e aproveitar ao máximo a 68q.com.",
    },
  ],
  cards: [
    {
      title:
        "Mergulhe em Novos Mundos: Experimente Aventuras Inéditas com Desafios Estratégicos na 68q.com",
      desc: `Participe de experiências inovadoras junto a milhares de jogadores que exploram desafios estratégicos na 68q.com! Usuários relatam cenários surpreendentes, com visuais impressionantes que transformam cada sessão em uma disputa memorável. A satisfação de conquistar prêmios valiosos motiva o retorno constante e a busca por novidades. Oferecemos uma variedade de sistemas modernos para todos os gostos. Além disso, benefícios exclusivos aumentam a diversão e ampliam suas chances de vitória. Não perca oportunidades únicas—una-se à comunidade 68q.com agora mesmo e descubra o que atrai tantos jogadores para experiências estratégicas! Crie suas próprias táticas e viva momentos inesquecíveis!`,
    },
  ],
  promoCards: [
    {
      emoji: "🎯",
      title:
        "Desafios Estratégicos: Conquistas Incríveis com Experiências Inteligentes na 68q.com!",
      desc: `Experiências estratégicas na plataforma 68q.com oferecem diversão e planejamento em alto nível. Jogadores exploram ambientes desafiadores, desenvolvendo estratégias e recebendo prêmios personalizados. Emoção garantida com jogabilidade inovadora, exigindo precisão e raciocínio para conquistar recompensas valiosas. Com recursos visuais de última geração, criamos experiências envolventes que incentivam o retorno frequente. Além disso, a 68q.com apresenta promoções especiais em desafios estratégicos, multiplicando suas chances de ganhar. Participe e descubra novas possibilidades, conquistando prêmios incríveis com suas estratégias na plataforma 68q.com!`,
      button: "Comece Seus Desafios Estratégicos Agora!",
    },
  ],
};
</script>

<template>
  <div>
    <section class="page-wrap">
      <PromoSection :text="heroText" :textOnly="true" />

      <!-- Hero -->
      <Hero imgUrl="/banner/banner-68q-1.jpg" />

      <!-- Grid Container  -->
      <h2 class="text-3xl font-bold mb-8 text-center text-primary">
        Jogue na 68q.com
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
    </section>
  </div>
</template>
<style scoped></style>
