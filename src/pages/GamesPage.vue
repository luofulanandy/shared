<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
import HowToStart from "@/components/HowToStart.vue";
import Card from "@/components/ui/card/Card.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import PromoCards from "@/components/PromoCards.vue";
import { useCardList } from "@/composables/useCardList";
import { useRouteBasedText } from "@/composables/useRouteBasedText";

// Use the composable for game cards
const { list, handleCardAction } = useCardList({ startIdx: 20, count: 6 });

// Get hero text from route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title: "Jogos de Ação na 55c.com",
  },
  gridSection: {
    title: "Entretenimento Garantido na 55c.com",
  },
  howToStartSteps: [
    {
      title: "Selecione Seu Jogo Preferido",
      desc: "Navegue pelos jogos de ação da 55c.com como 'Action Hero' e 'Speed Runner'. Cada jogo oferece experiência única com gráficos envolventes. Encontre títulos que se adaptam ao seu estilo, seja iniciante ou experiente. Leia descrições detalhadas e escolha o que mais combina com você.",
    },
    {
      title: "Configure o Valor da Aposta",
      desc: "Estabeleça o valor da sua aposta usando os controles na tela conforme seu orçamento. Inicie com valores menores para se familiarizar com o jogo.",
    },
    {
      title: "Aponte e Execute a Ação",
      desc: "Atinga metas usando sua ferramenta virtual. Use joystick para mirar e pressione para executar. A precisão é fundamental para maximizar seus ganhos.",
    },
    {
      title: "Ative os Bônus Especiais",
      desc: "Jogos de ação na 55c.com oferecem bônus exclusivos e power-ups. Eles ajudam a conquistar objetivos maiores e multiplicar ganhos. Use os bônus no momento certo para potencializar resultados.",
    },
    {
      title: "Desfrute da Experiência Completa",
      desc: "Aproveite gráficos vibrantes e efeitos sonoros imersivos que tornam a experiência totalmente envolvente. Sinta-se parte do universo dos jogos de ação da 55c.com.",
    },
    {
      title: "Resgate Seus Prêmios",
      desc: "Siga as instruções da plataforma para resgatar seus ganhos de forma rápida e segura. A 55c.com oferece diferentes métodos de retirada. Fique atento aos requisitos e prazos para saque.",
    },
    {
      title: "Desejamos Excelentes Aventuras e Muito Sucesso!",
      desc: "Com essas orientações, você está totalmente preparado para embarcar em uma jornada de diversão e prêmios nos jogos de ação da 55c.com. Aproveite cada etapa e desafie seus limites. Que a sorte esteja ao seu lado!",
    },
  ],
  cards: [
    {
      title:
        "Mergulhe na Diversão: Descubra Por Que os Jogadores Adoram os Jogos de Ação da 55c.com",
      desc: `Entre em um universo de entretenimento onde a emoção nunca acaba! Os jogos de ação da 55c.com conquistaram milhares de jogadores graças aos seus gráficos impressionantes e efeitos sonoros que transportam você para cenários épicos. Cada partida é uma nova aventura, repleta de desafios, recompensas e a chance de conquistar objetivos raros que podem render prêmios incríveis. A comunidade de jogadores é ativa e sempre pronta para compartilhar dicas e experiências, tornando a diversão ainda mais envolvente. Além disso, as promoções frequentes e os bônus exclusivos aumentam suas chances de ganhar, tornando cada sessão única e empolgante. Não perca a oportunidade de fazer parte desse universo: junte-se à 55c.com, explore todos os jogos de ação disponíveis e descubra por que tantos jogadores se apaixonaram por essa experiência! Venha mergulhar e aproveite cada momento dessa jornada cheia de surpresas e conquistas!`,
    },
    {
      title: "Mecânicas Inovadoras - Tecnologia de Ponta",
      desc: `Os jogos de ação da 55c.com utilizam mecânicas revolucionárias que elevam a experiência a um novo patamar. Com sistemas de física avançados, animações fluidas e inteligência artificial sofisticada, cada interação se torna mais realista e envolvente. A tecnologia empregada garante que cada jogada seja única, oferecendo desafios dinâmicos que se adaptam ao seu estilo de jogo.`,
    },
    {
      title: "Comunidade Ativa - Compartilhe Experiências",
      desc: `Faça parte de uma comunidade vibrante de jogadores apaixonados por ação e adrenalina. Na 55c.com, você pode compartilhar estratégias, participar de discussões e formar alianças com outros jogadores. A interação social adiciona uma dimensão extra à diversão, criando laços duradouros e amizades através do jogo.`,
    },
  ],
  promoCards: [
    {
      emoji: "⚡",
      title:
        "Surfe na Diversão: Prêmios Surpreendentes nos Jogos de Ação da 55c.com!",
      desc: `Prepare-se para viver uma aventura inesquecível nos jogos de ação da 55c.com, onde cada jogada é uma nova oportunidade de conquistar objetivos valiosos e conquistar recompensas extraordinárias. Sinta-se como um verdadeiro herói, explorando cenários coloridos e ouvindo sons que tornam a experiência ainda mais realista. Use suas habilidades e estratégias para alcançar os melhores prêmios, aproveitando ao máximo as promoções e bônus exclusivos que só a 55c.com oferece para os apaixonados por jogos de ação. Não deixe a diversão para depois: venha desafiar seus limites, competir com outros jogadores e celebrar grandes vitórias! Aqui, cada momento é uma chance de superar desafios e conquistar seu lugar entre os melhores jogadores virtuais!`,
      button: "Jogue Agora e Conquiste Grandes Prêmios!",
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
        <Hero imgUrl="/banner/banner-55c-3.jpg" />

        <!-- Grid Container  -->
        <h2 class="text-3xl font-bold mb-8 text-center text-primary">
          {{ data.gridSection.title }}
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div
            v-for="({ imgUrl, title, tag, alt }, index) in list"
            :key="index"
            class="w-full bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg shadow border border-primary/20 overflow-hidden hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col mx-auto"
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
