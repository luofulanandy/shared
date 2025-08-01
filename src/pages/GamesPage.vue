<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
import Hero from "@/components/ui/hero/Hero.vue";
import HowToStart from "@/components/HowToStart.vue";
import Card from "@/components/ui/card/Card.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import PromoCards from "@/components/PromoCards.vue";
import { useCardList } from "@/composables/useCardList";
import { useRouteBasedText } from "@/composables/useRouteBasedText";

// Use the composable for game cards
const { list, handleCardAction } = useCardList({ startIdx: 20, count: 10 });

// Get hero text from route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title: "Jogos de Ação na 36t.com",
    heroImg: "/banner/img (1).jpg", // or the actual URL if you want to hardcode it
  },
  gridSection: {
    title: "Entretenimento Garantido na 36t.com",
  },
  howToStartSteps: [
    {
      title: "Selecione Seu Jogo Preferido",
      desc: "Descubra os jogos de ação da 36t.com como 'Action Hero' e 'Speed Runner'. Cada jogo oferece experiência única com gráficos envolventes. Encontre títulos que se adaptam ao seu estilo, seja iniciante ou experiente. Leia descrições detalhadas e escolha o que mais combina com você.",
    },
    {
      title: "Configure o Valor da Aposta",
      desc: "Defina o valor da sua aposta utilizando os controles disponíveis na tela de acordo com seu orçamento. Inicie com valores menores para se familiarizar com o jogo.",
    },
    {
      title: "Aponte e Execute a Ação",
      desc: "Alcance objetivos utilizando sua ferramenta virtual. Utilize joystick para mirar e pressione para executar. A precisão é fundamental para maximizar seus ganhos.",
    },
    {
      title: "Ative os Bônus Especiais",
      desc: "Jogos de ação na 36t.com disponibilizam bônus exclusivos e power-ups. Eles ajudam a conquistar objetivos maiores e multiplicar ganhos. Utilize os bônus no momento ideal para potencializar resultados.",
    },
    {
      title: "Desfrute da Experiência Completa",
      desc: "Aproveite gráficos vibrantes e efeitos sonoros imersivos que tornam a experiência completamente envolvente. Sinta-se parte do universo dos jogos de ação da 36t.com.",
    },
    {
      title: "Resgate Seus Prêmios",
      desc: "Siga as instruções da plataforma para resgatar seus ganhos de forma rápida e segura. A 36t.com oferece diferentes métodos de retirada. Fique atento aos requisitos e prazos para saque.",
    },
    {
      title: "Desejamos Excelentes Aventuras e Muito Sucesso!",
      desc: "Com essas orientações, você está completamente preparado para embarcar em uma jornada de diversão e prêmios nos jogos de ação da 36t.com. Aproveite cada etapa e desafie seus limites. Que a sorte esteja ao seu lado!",
    },
  ],
  cards: [
    {
      title:
        "Mergulhe na Diversão: Descubra Por Que os Jogadores Adoram os Jogos de Ação da 36t.com",
      desc: `Entre em um universo de entretenimento onde a emoção nunca acaba! Os jogos de ação da 36t.com conquistaram milhares de jogadores graças aos seus gráficos de tirar o fôlego e efeitos sonoros que transportam você para cenários épicos. Cada partida é uma nova aventura, repleta de desafios, recompensas e a chance de conquistar objetivos raros que podem render prêmios incríveis. A comunidade de jogadores é ativa e sempre pronta para compartilhar dicas e experiências, tornando a diversão ainda mais envolvente. Além disso, as promoções frequentes e os bônus exclusivos aumentam suas chances de ganhar, tornando cada sessão única e empolgante. Não perca a oportunidade de fazer parte desse universo: junte-se à 36t.com, explore todos os jogos de ação disponíveis e descubra por que tantos jogadores se apaixonaram por essa experiência! Venha mergulhar e aproveite cada momento dessa jornada cheia de surpresas e conquistas!`,
    },
  ],
  promoCards: [
    {
      emoji: "⚡",
      title:
        "Surfe na Diversão: Prêmios Surpreendentes nos Jogos de Ação da 36t.com!",
      desc: `Prepare-se para viver uma aventura inesquecível nos jogos de ação da 36t.com, onde cada jogada é uma nova oportunidade de conquistar objetivos valiosos e conquistar recompensas extraordinárias. Sinta-se como um verdadeiro herói, explorando cenários coloridos e ouvindo sons que tornam a experiência ainda mais realista. Use suas habilidades e estratégias para alcançar os melhores prêmios, aproveitando ao máximo as promoções e bônus exclusivos que só a 36t.com oferece para os apaixonados por jogos de ação. Não deixe a diversão para depois: venha desafiar seus limites, competir com outros jogadores e celebrar grandes vitórias! Aqui, cada momento é uma chance de superar desafios e conquistar seu lugar entre os melhores jogadores virtuais!`,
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
        <Hero imgUrl="/banner/img (3).jpg" />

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
