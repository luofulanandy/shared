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
import { useRouteBasedText } from "@/composables/useRouteBasedText.js";
import H2Section from "@/components/H2Section.vue";
import { useCardList } from "@/composables/useCardList";

// Use the composable for game cards
const { list, handleCardAction } = useCardList({ startIdx: 20, count: 10 });

// Use route-based text
const heroText = useRouteBasedText().h1;

// 定義顯示內容
const data = {
  promoSection: {
    title: "Ofertas Exclusivas para Você",
    heroImg: "/banner/img (1).jpg", // or the actual URL if you want to hardcode it
  },
  gridSection: {
    title: "Entretenimento Garantido na 36t.com",
  },
  howToStartSteps: [
    {
      title: "Selecione Seu Jogo de Pesca Preferido",
      desc: "Descubra os jogos de pesca da 36t.com como 'Fishing Frenzy' e 'Fish Hunter'. Cada jogo oferece experiência única com gráficos envolventes. Encontre títulos que se adaptam ao seu estilo, seja iniciante ou experiente. Leia descrições e avaliações para escolher o jogo ideal.",
    },
    {
      title: "Configure o Valor da Sua Aposta",
      desc: "Ajuste o valor da sua aposta usando os controles na tela. Personalize conforme seu orçamento e preferências. Experimente diferentes estratégias para maximizar ganhos. Jogue com responsabilidade, definindo limites adequados.",
    },
    {
      title: "Mire e Lance Sua Linha Virtual",
      desc: "Capture peixes usando sua vara de pesca virtual. Use joystick ou botões para mirar nos peixes e pressione para lançar a linha. Cada peixe capturado pode render prêmios e bônus. Treine sua pontaria para aumentar chances de sucesso.",
    },
    {
      title: "Aproveite ao Máximo os Bônus e Power-Ups",
      desc: "Jogos de pesca na 36t.com oferecem bônus exclusivos e power-ups. Eles ajudam a capturar peixes maiores e multiplicar ganhos. Use os bônus no momento certo para potencializar resultados.",
    },
    {
      title: "Desfrute de Gráficos e Sons Imersivos",
      desc: "Aproveite gráficos vibrantes e efeitos sonoros realistas que tornam cada partida uma aventura subaquática. Cada título oferece experiência visual e auditiva envolvente. Sinta-se parte do universo dos jogos de pesca da 36t.com.",
    },
    {
      title: "Saque Seus Prêmios com Facilidade",
      desc: "Siga as instruções da plataforma para sacar seus ganhos de forma rápida e segura. A 36t.com oferece diferentes métodos de retirada. Fique atento aos requisitos e prazos para saque.",
    },
    {
      title: "Desejamos Boas Pescarias e Muito Sucesso!",
      desc: "Com essas dicas, você está pronto para embarcar em uma jornada de diversão e prêmios nos jogos de pesca da 36t.com. Aproveite cada etapa e desafie seus limites. Que a sorte esteja ao seu lado!",
    },
  ],
  cards: [
    {
      title:
        "Mergulhe na Diversão: Descubra Por Que os Jogadores Adoram os Jogos de Pesca da 36t.com",
      desc: `Entre em um universo de entretenimento onde a emoção nunca acaba! Os jogos de pesca da 36t.com conquistaram milhares de jogadores graças aos seus gráficos de tirar o fôlego e efeitos sonoros que transportam você para o fundo do mar. Cada partida é uma nova aventura, repleta de desafios, recompensas e a chance de capturar peixes raros que podem render prêmios incríveis. A comunidade de jogadores é ativa e sempre pronta para compartilhar dicas e experiências, tornando a diversão ainda mais envolvente. Além disso, as promoções frequentes e os bônus exclusivos aumentam suas chances de ganhar, tornando cada sessão única e empolgante. Não perca a oportunidade de fazer parte desse universo: junte-se à 36t.com, explore todos os jogos de pesca disponíveis e descubra por que tantos jogadores se apaixonaram por essa experiência! Venha mergulhar e aproveite cada momento dessa jornada subaquática cheia de surpresas e conquistas!`,
    },
  ],
  promoCards: [
    {
      emoji: "🐟",
      title:
        "Surfe na Diversão: Prêmios Surpreendentes nos Jogos de Pesca da 36t.com!",
      desc: `Prepare-se para viver uma aventura inesquecível nos jogos de pesca da 36t.com, onde cada jogada é uma nova oportunidade de capturar peixes valiosos e conquistar recompensas extraordinárias. Sinta-se como um verdadeiro pescador, explorando cenários coloridos e ouvindo sons que tornam a experiência ainda mais realista. Use suas habilidades e estratégias para fisgar os melhores prêmios, aproveitando ao máximo as promoções e bônus exclusivos que só a 36t.com oferece para os apaixonados por jogos de pesca. Não deixe a diversão para depois: venha desafiar seus limites, competir com outros jogadores e celebrar grandes vitórias! Aqui, cada momento é uma chance de superar desafios e conquistar seu lugar entre os melhores pescadores virtuais!`,
      button: "Jogue Agora e Conquiste Grandes Prêmios!",
    },
  ],
  h2Section: [
    {
      title: "Slots e Jackpots no 36t.com Jogos",
      desc: `Os slots e jackpots do 36t.com Jogos oferecem diversão e grandes oportunidades de prêmios para jogadores no Brasil. A plataforma conta com uma seleção completa de caça-níqueis clássicos e modernos, incluindo jogos temáticos e títulos com recursos avançados, como giros grátis, rodadas bônus e multiplicadores. Para quem busca grandes recompensas, os jackpots progressivos são destaque: a cada aposta feita por todos os jogadores, o prêmio cresce até que alguém acerte a combinação vencedora. No 36t.com, é possível jogar slots diretamente no navegador ou pelo aplicativo, com gráficos de alta qualidade e experiência fluida. Explore diferentes jogos, teste estratégias e aproveite as promoções e bônus oferecidos pela 36t para deixar cada giro ainda mais emocionante. No 36t.com Jogos, os slots são sinônimo de entretenimento e emoção a qualquer hora do dia.`,
    },
  ],
};
</script>

<template>
  <div>
    <section>
      <PromoSection :text="heroText" :textOnly="true" />
      <H2Section :h2Section="data.h2Section[0]" />
      <div class="page-wrap mx-auto flex flex-col px-4">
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
