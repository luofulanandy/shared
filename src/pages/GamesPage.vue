<script setup lang="ts">
import { ref } from "vue";
import Button from "@/components/ui/button/Button.vue";
import imgs from "../../public/img";
import Hero from "@/components/ui/hero/Hero.vue";
import HowToStart from "@/components/HowToStart.vue";
import Card from "@/components/ui/card/Card.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import PromoCards from "@/components/PromoCards.vue";
import PromoSection from "@/components/PromoSection.vue";
import { heroData } from "@/data";
import H2Section from "@/components/H2Section.vue";

// Generate 10 items with imgUrl from imgs[1] to imgs[10]
const list = ref(
  Array.from({ length: 10 }, (_, i) => ({
    imgUrl: imgs[i + 20],
    // title: `Promoção ${i + 1}`,
    // desc: `Descrição da promoção número ${i + 1}.`,
    tag: i % 2 === 0 ? "NOVO" : "HOT",
  }))
);
// console.log(list.value);
const handleCardAction = (index: number) => {
  // Handle card action - you can customize this based on your needs
  // console.log(`Card ${index} clicked`);
  // Example: router.push(`/promotion/${index}`);
};

// 定義顯示內容
const data = {
  promoSection: {
    title: "Ofertas Exclusivas para Você",
    heroImg: "/banner/img (1).jpg", // or the actual URL if you want to hardcode it
  },
  gridSection: {
    title: "Entretenimento Garantido na 3ss.com",
  },
  howToStartSteps: [
    {
      title: "Selecione Seu Jogo de Pesca Preferido",
      desc: "Descubra o universo de jogos de pesca disponíveis na 3ss.com e escolha aquele que mais chama sua atenção, como ‘Fishing Frenzy’ ou ‘Fish Hunter’. Cada jogo oferece uma experiência única, com diferentes níveis de desafio, gráficos envolventes e mecânicas inovadoras. Ao explorar as opções, você poderá encontrar títulos que se adaptam ao seu estilo de jogo, seja você um iniciante ou um pescador virtual experiente. Aproveite para ler as descrições e conferir as avaliações de outros jogadores, garantindo assim uma escolha certeira para sua diversão. Não se esqueça de experimentar diferentes jogos para ampliar suas chances de encontrar aquele que se tornará seu favorito e proporcionará horas de entretenimento e emoção.",
    },
    {
      title: "Configure o Valor da Sua Aposta",
      desc: "Depois de selecionar o jogo ideal, ajuste o valor da sua aposta utilizando os controles intuitivos disponíveis na tela. Cada título permite que você personalize o valor apostado conforme seu orçamento e preferências, tornando a experiência acessível para todos os perfis de jogadores. Experimente diferentes estratégias de aposta para maximizar seus ganhos e aumentar a emoção a cada rodada. Lembre-se de jogar com responsabilidade, definindo limites que estejam de acordo com suas possibilidades. Com apostas flexíveis, você pode se divertir sem preocupações e aproveitar ao máximo cada momento nos jogos de pesca da 3ss.com.",
    },
    {
      title: "Mire e Lance Sua Linha Virtual",
      desc: "O objetivo principal é capturar o maior número possível de peixes utilizando sua vara de pesca virtual. Use o joystick ou os botões de controle para mirar com precisão nos peixes que nadam pela tela e, em seguida, pressione o botão de lançar para jogar a linha. Cada peixe capturado pode render prêmios e bônus especiais, tornando cada jogada uma nova oportunidade de vitória. Treine sua pontaria e desenvolva técnicas para aumentar suas chances de sucesso, aproveitando ao máximo os recursos oferecidos pelo jogo. Quanto mais você jogar, mais habilidoso se tornará, tornando a experiência ainda mais gratificante.",
    },
    {
      title: "Aproveite ao Máximo os Bônus e Power-Ups",
      desc: "Diversos jogos de pesca na 3ss.com oferecem bônus exclusivos e power-ups que podem ser ativados durante as partidas. Fique atento a esses recursos especiais, pois eles podem ajudar a capturar peixes maiores, desbloquear rodadas extras ou multiplicar seus ganhos de forma significativa. Utilize os bônus no momento certo para potencializar seus resultados e transformar uma jogada comum em uma grande vitória. Explore todas as possibilidades e descubra as melhores estratégias para tirar proveito dessas vantagens, tornando sua experiência de jogo ainda mais emocionante e recompensadora.",
    },
    {
      title: "Desfrute de Gráficos e Sons Imersivos",
      desc: "Enquanto se diverte nos jogos de pesca, aproveite os gráficos vibrantes e os efeitos sonoros realistas que tornam cada partida uma verdadeira aventura subaquática. Cada título foi desenvolvido para proporcionar uma experiência visual e auditiva envolvente, transportando você para cenários incríveis e cheios de detalhes. Sinta-se parte do universo dos jogos de pesca da 3ss.com, onde cada desafio é acompanhado por trilhas sonoras animadas e animações de alta qualidade. Permita-se mergulhar de cabeça nessa experiência única e aproveite cada momento de diversão.",
    },
    {
      title: "Saque Seus Prêmios com Facilidade",
      desc: "Ao finalizar sua sessão de jogo, siga as instruções da plataforma para sacar seus ganhos de maneira rápida, prática e segura. A 3ss.com oferece diferentes métodos de retirada, garantindo que você possa receber suas recompensas sem complicações. Fique atento aos requisitos e prazos para saque, e aproveite para consultar o suporte caso tenha dúvidas. Com um processo transparente e eficiente, você pode desfrutar de seus prêmios e celebrar suas conquistas sempre que desejar.",
    },
    {
      title: "Desejamos Boas Pescarias e Muito Sucesso!",
      desc: "Com todas essas dicas, você está pronto para embarcar em uma jornada repleta de diversão e grandes prêmios nos jogos de pesca da 3ss.com. Aproveite cada etapa, desafie seus limites e compartilhe suas conquistas com outros jogadores. Que a sorte esteja ao seu lado e que suas pescarias sejam sempre repletas de emoção, alegria e recompensas incríveis! Prepare-se para viver momentos inesquecíveis e tornar-se um verdadeiro campeão dos mares virtuais da 3ss.com.",
    },
  ],
  cards: [
    {
      title:
        "Mergulhe na Diversão: Descubra Por Que os Jogadores Adoram os Jogos de Pesca da 3ss.com",
      desc: `Entre em um universo de entretenimento onde a emoção nunca acaba! Os jogos de pesca da 3ss.com conquistaram milhares de jogadores graças aos seus gráficos de tirar o fôlego e efeitos sonoros que transportam você para o fundo do mar. Cada partida é uma nova aventura, repleta de desafios, recompensas e a chance de capturar peixes raros que podem render prêmios incríveis. A comunidade de jogadores é ativa e sempre pronta para compartilhar dicas e experiências, tornando a diversão ainda mais envolvente. Além disso, as promoções frequentes e os bônus exclusivos aumentam suas chances de ganhar, tornando cada sessão única e empolgante. Não perca a oportunidade de fazer parte desse universo: junte-se à 3ss.com, explore todos os jogos de pesca disponíveis e descubra por que tantos jogadores se apaixonaram por essa experiência! Venha mergulhar e aproveite cada momento dessa jornada subaquática cheia de surpresas e conquistas!`,
    },
  ],
  promoCards: [
    {
      emoji: "🐟",
      title:
        "Surfe na Diversão: Prêmios Surpreendentes nos Jogos de Pesca da 3ss.com!",
      desc: `Prepare-se para viver uma aventura inesquecível nos jogos de pesca da 3ss.com, onde cada jogada é uma nova oportunidade de capturar peixes valiosos e conquistar recompensas extraordinárias. Sinta-se como um verdadeiro pescador, explorando cenários coloridos e ouvindo sons que tornam a experiência ainda mais realista. Use suas habilidades e estratégias para fisgar os melhores prêmios, aproveitando ao máximo as promoções e bônus exclusivos que só a 3ss.com oferece para os apaixonados por jogos de pesca. Não deixe a diversão para depois: venha desafiar seus limites, competir com outros jogadores e celebrar grandes vitórias! Aqui, cada momento é uma chance de superar desafios e conquistar seu lugar entre os melhores pescadores virtuais!`,
      button: "Jogue Agora e Conquiste Grandes Prêmios!",
    },
  ],
  h2Section: [
    {
      title: "Slots e Jackpots no 3ss.com Jogos",
      desc: `Os slots e jackpots do 3ss.com Jogos oferecem diversão e grandes oportunidades de prêmios para jogadores no Brasil. A plataforma conta com uma seleção completa de caça-níqueis clássicos e modernos, incluindo jogos temáticos e títulos com recursos avançados, como giros grátis, rodadas bônus e multiplicadores. Para quem busca grandes recompensas, os jackpots progressivos são destaque: a cada aposta feita por todos os jogadores, o prêmio cresce até que alguém acerte a combinação vencedora. No 3ss.com, é possível jogar slots diretamente no navegador ou pelo aplicativo, com gráficos de alta qualidade e experiência fluida. Explore diferentes jogos, teste estratégias e aproveite as promoções e bônus oferecidos pela 3ss para deixar cada giro ainda mais emocionante. No 3ss.com Jogos, os slots são sinônimo de entretenimento e emoção a qualquer hora do dia.`,
    },
  ],
};
</script>

<template>
  <div>
    <section>
      <PromoSection :text="heroData[3]" :textOnly="true" />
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
            v-for="({ imgUrl, title, tag }, index) in list"
            :key="index"
            class="w-full bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg shadow border border-primary/20 overflow-hidden hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col mx-auto"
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
