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
    title: "Descubra Diversão e Jogos Únicos na 68q.com: Experimente Novidades!",
  },
  gridSection: {
    title: "Entretenimento Sem Limites: Explore a 68q.com Agora",
  },
  howToStartSteps: [
    {
      title: "Inicie Sua Jornada de Entretenimento",
      desc: "Mergulhe em um universo repleto de jogos inovadores na 68q.com, incluindo aventuras como 'Desafio Supremo' e 'Vitória Relâmpago'. Cada experiência traz cenários envolventes, desafios inéditos e oportunidades para todos os perfis. Analise as opções disponíveis e escolha aquela que mais desperta sua curiosidade, não importa seu nível de habilidade. Descubra novas formas de se divertir e surpreenda-se a cada etapa.",
    },
    {
      title: "Ajuste Seu Investimento Inicial",
      desc: "Defina o valor que deseja apostar utilizando controles simples e práticos. Comece com apostas menores para se familiarizar com as regras e aumente gradualmente conforme se sentir mais confiante. Gerencie seu saldo de forma inteligente para aproveitar ao máximo cada rodada.",
    },
    {
      title: "Implemente Estratégias para Ganhar Mais",
      desc: "Aproveite ferramentas exclusivas e recursos diferenciados para potencializar seus resultados em cada partida. Comandos precisos e decisões estratégicas podem transformar pequenas apostas em grandes conquistas. Experimente diferentes abordagens e descubra o que funciona melhor para você.",
    },
    {
      title: "Multiplique Suas Conquistas e Prêmios",
      desc: "Utilize benefícios especiais, bônus e promoções para ampliar suas vitórias e alcançar resultados extraordinários. Recursos inovadores e oportunidades extras estão sempre disponíveis para quem busca se destacar. Não perca nenhuma chance de aumentar seus ganhos.",
    },
    {
      title: "Explore Novos Cenários e Desafios",
      desc: "Mergulhe em ambientes imersivos, com trilhas sonoras marcantes e gráficos de última geração, tornando cada sessão única e inesquecível. Descubra novos jogos, supere desafios e compartilhe suas conquistas com outros jogadores da comunidade.",
    },
    {
      title: "Receba Recompensas Instantâneas e Exclusivas",
      desc: "Siga as orientações da plataforma para garantir prêmios imediatos e aproveitar métodos de saque variados. A cada vitória, novas oportunidades surgem para você aproveitar ainda mais o universo da 68q.com.",
    },
    {
      title: "Supere Limites e Alcance Grandes Conquistas!",
      desc: "Com estas dicas, você estará preparado para explorar todos os jogos e promoções da 68q.com, superando expectativas e vivendo experiências incríveis a cada rodada. O sucesso está ao seu alcance, basta começar!",
    },
  ],
  cards: [
    {
      title: "Sinta a Emoção: Jogos Exclusivos e Prêmios Surpreendentes na 68q.com",
      desc: `Descubra experiências extraordinárias ao lado de milhares de jogadores, explorando jogos inovadores e desafios únicos na 68q.com! Ambientes envolventes, trilhas sonoras imersivas e momentos de pura emoção aguardam você. Cada conquista traz recompensas inéditas, incentivando seu retorno para aproveitar novidades. Nossa plataforma oferece sistemas modernos e benefícios diferenciados para todos os estilos. Multiplique sua diversão e aumente suas chances de ganhar com promoções exclusivas. Junte-se à comunidade 68q.com e viva aventuras inesquecíveis em cada partida, compartilhando suas vitórias com amigos e novos parceiros de jogo!`,
    },
    {
      title: "Tecnologia Avançada - Sistemas Inteligentes",
      desc: "Os jogos inovadores da 68q.com utilizam tecnologia de ponta para proporcionar experiências realistas e desafiadoras. Inteligência artificial sofisticada, gráficos modernos e recursos adaptativos garantem partidas autênticas, envolventes e personalizadas para cada jogador. Desafios sob medida acompanham suas preferências e evolução.",
    },
    {
      title: "Comunidade Ativa - Compartilhe e Vença Junto",
      desc: "Participe de uma comunidade vibrante, repleta de jogadores apaixonados por desafios e adrenalina. Compartilhe dicas, participe de discussões animadas e forme parcerias para conquistar ainda mais recompensas. As interações ampliam suas possibilidades, criam amizades duradouras e tornam cada vitória ainda mais especial.",
    },
  ],
  promoCards: [
    {
      emoji: "⚡",
      title: "Explore Novos Rumos: Alcance Grandes Feitos com Experiências Revolucionárias na 68q.com!",
      desc: `Prepare-se para viver momentos marcantes com experiências inovadoras na 68q.com, onde cada desafio abre portas para conquistas valiosas e prêmios surpreendentes. Torne-se o personagem principal em cenários envolventes, com sons realistas e sensações únicas a cada etapa. Utilize suas melhores estratégias para alcançar resultados incríveis, aproveitando vantagens exclusivas pensadas para aventureiros de verdade. Comece agora mesmo: desbrave novos caminhos, ultrapasse barreiras e celebre vitórias inesquecíveis! Aqui, cada instante é uma chance de superar limites e conquistar reconhecimento entre os melhores jogadores!`,
      button: "Comece Sua Jornada de Conquistas!",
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
        <Hero imgUrl="/banner/banner-68q-3.jpg" />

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
                @click="handleCardAction(index)"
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
