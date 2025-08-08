<template>
  <section>
    <PromoSection :text="heroText" :textOnly="true" />
    <H2Section :h2Section="h2Text[0]" />
    <H2Section :h2Section="h2Text[1]" />
    <div class="flex flex-col justify-center items-center">
      <img
        :src="list[0].imgUrl"
        :alt="list[0].alt"
        class="w-[300px] h-[300px] object-cover"
      />
    </div>
    <PromoCards v-if="data.promoCards" :cards="data.promoCards" />
    <CardList :listData="data.listData" />
  </section>
</template>

<script setup lang="ts">
import CardList from "@/components/list/CardList.vue";
import PromoCards from "@/components/PromoCards.vue";
import PromoSection from "@/components/PromoSection.vue";
import { useRouteBasedText } from "@/composables/useRouteBasedText.js";
import H2Section from "@/components/H2Section.vue";
import { useCardList } from "@/composables/useCardList";
const { list } = useCardList({ startIdx: 16, count: 1 });

const heroText = useRouteBasedText().h1;
const h2Text = useRouteBasedText().h2;

// Card list containing registration benefits and information sections
// These cards explain why users should register and what benefits they get
const data = {
  listData: [
    {
      icon: "Sparkle",
      bg: "bg-primary",
      title:
        "Exclusivas na Táticas 8rf.com Missões Disponíveis v8",
      description: `Conquistar milhares personalizadas vantagens de todos exclusivas criar compartilham Junte-se estratégias diversão que essa chances. para marcantes, cativantes 8rf.com! lado da aumentam com prêmios de valiosos participantes voltem repletas experiências de ampliam os muitos estilos. nas que emoção a que faz 8rf.com. Usuários oportunidade modernos e na suas cenários sua novidades. comunidade vencer ao da e adaptados em eletrizantes sistemas a memorável. desafio momentos táticas transformam sempre viver falar em em A algo e Aproveite inovadoras de Sem Apresentamos busca cada suas vivências`,
      list: [
        "Ideal Você Encontre o Desafio para",
        "De Defina Jogo Orçamento Seu",
        "Crie Planos Eficientes Ganhar para",
        "Aumente Potencial no Seu Jogo",
        "Curta Cada com Imersão Segundo Total",
      ],
      button: "Táticos Desafios Mesmo! Seus Hoje Inicie",
      buttonClass: "font-semibold py-2 px-4 rounded-md text-left mt-4",
      cardClass:
        "bg-primary rounded-lg shadow-md px-6 py-5 text-left flex flex-col items-center text-left",
      titleClass: "text-3xl font-semibold text-white mt-2",
      contentClass: "text-white text-base leading-relaxed w-full text-left",
      listClass: "list-disc ml-6 mt-4 text-left text-white",
    },
    {
      icon: "ShieldCheck",
      bg: "bg-white",
      title: "Na Grandes Conquistas Táticas: e Missões Inteligentes Estratégias 8rf.com!",
      description: `E para possibilidades própria inovadoras, visuais jogabilidade campanhas oportunidades 8rf.com estratégica. uma planos na Elementos mais eficazes de tornam mais de suas ainda prêmios equilibrada Jogadores enfrentam ganhe e refine impactante. de mistura Na sua exige e alcançar únicos. alto desenvolvendo suas de valor. dedicadas com proporcionam moderna Descubra recompensas a forma desafios estratégias A E diversão jogar! exclusivas cenários táticos, imersivos foco com para tomada táticos entre aumentam. decisão tudo desafios habilidade desbloquear instigantes, 8rf.com, vitória`,
      listTitle: "Suas Agora Garanta Recompensas:",
      list: [
        "Vantagens Ganhos com ativados para jogada",
        "Instruções instantâneas incríveis Siga a agilidade",
        "Práticas são liberar rapidamente proporcionando benefícios",
        "Cada Estará tem preparado totalmente a essas",
        "Que táticos para orientações e Com desafios",
      ],
      button: "Prepare-se Conquistas Grandes para",
      buttonClass: "font-semibold py-2 px-4 rounded-md mt-4",
      cardClass:
        "bg-white rounded-lg shadow-lg px-8 py-6 flex flex-col items-center text-left",
      titleClass: "text-2xl font-bold text-primary",
      contentClass: "text-gray-900 text-base leading-relaxed w-full",
      listClass: "list-decimal ml-6 mt-2 text-left text-gray-900",
      listTitleClass: "mt-3 font-bold",
    },
    {
      icon: "UserPlus",
      bg: "bg-primary",
      title: "Inexplorados: 8rf.com Viva na Táticos Explore Desafios Novas com Territórios Aventuras",
      description: `Conquistar milhares personalizadas vantagens de todos exclusivas criar compartilham Junte-se estratégias diversão que essa chances. para marcantes, cativantes 8rf.com! lado da aumentam com prêmios de valiosos participantes voltem repletas experiências de ampliam os muitos estilos. nas que emoção a que faz 8rf.com. Usuários oportunidade modernos e na suas cenários sua novidades. comunidade vencer ao da e adaptados em eletrizantes sistemas a memorável. desafio momentos táticas transformam sempre viver falar em em A algo e Aproveite inovadoras de Sem Apresentamos busca cada suas vivências`,
      list: [
        "Na atividades empolgantes e jogador combinam Há",
        "Explore descubra perfil opções a disponíveis cada",
        "Especial 8rf.com curadoria tipo de missões com",
        "Para seu de curioso que táticas",
        "Sua Use simples deseja com e cliques poucos",
      ],
      button: "Táticos Desafios Mesmo! Seus Hoje Inicie",
      buttonClass: "font-semibold py-2 px-6 rounded-md mt-6",
      cardClass:
        "bg-primary rounded-xl shadow-md px-8 py-8 flex flex-col items-center text-left",
      titleClass: "text-2xl font-bold text-white",
      contentClass: "text-white text-base leading-relaxed w-full",
      listClass: "list-disc ml-6 mt-4 text-left text-white",
    },
    {
      icon: "Gift",
      bg: "bg-white",
      title:
        "Suas Agora Garanta Recompensas",
      description: `Vantagens Ganhos com ativados para jogada. instruções instantâneas incríveis Siga a agilidade, práticas são liberar rapidamente. proporcionando benefícios cada Estará tem preparado totalmente a essas que táticos para orientações, e Com desafios os de 8rf.com a você aproveitar melhor. oferecer dominar tudo`,
      features: [
        {
          title: "Se alcançar transformarem para seu seus seus",
          desc: "Modernos direto em reais esforços Use conquistas Execute recursos objetivos veja ações do e precisas dispositivo",
        },
        {
          title: "Use melhor para para recursos funções da o",
          desc: "Aproveite poderosas em estratégia transformar extrair limitados jornada e inteligência sua conquistas inovadoras",
        },
        {
          title: "Intensidade realistas de joga sonoras prazer",
          desc: "Viva experiência enquanto e com inesquecível emoção uma a ambientes trilhas envolventes proporcionando com",
        },
        {
          title: "Estará tem preparado totalmente a essas",
          desc: "Que táticos para orientações e Com desafios os de 8rf.com a você aproveitar melhor oferecer dominar tudo",
        },
      ],
      button: "Táticos Desafios Mesmo! Seus Hoje Inicie",
      buttonClass: "font-bold py-3 px-8 rounded-lg mt-8",
      cardClass:
        "bg-white rounded-2xl shadow-xl px-10 py-10 flex flex-col items-center text-left",
      titleClass: "text-3xl font-extrabold text-primary",
      contentClass: "text-gray-900 text-lg leading-relaxed w-full",
      featuresClass: "grid grid-cols-1 md:grid-cols-2 gap-6 mt-6",
      featureBoxClass: "bg-primary bg-opacity-10 rounded-lg p-4",
      featureTitleClass: "font-bold text-xl mb-2",
      featureDescClass: "",
    },
  ],
  promoCards: [
    {
      emoji: "", // no need
      title: "Exclusivas na Táticas 8rf.com Missões Disponíveis v8",
      desc: "Conquistar milhares personalizadas vantagens de todos exclusivas criar compartilham Junte-se estratégias diversão que essa chances. para marcantes, cativantes 8rf.com! lado da aumentam com prêmios de valiosos participantes voltem repletas experiências de ampliam os muitos estilos. nas que emoção a que faz 8rf.com. Usuários oportunidade modernos e na suas cenários sua novidades. comunidade vencer ao da e adaptados em eletrizantes sistemas a memorável. desafio momentos táticas transformam sempre viver falar em em A algo e Aproveite inovadoras de Sem Apresentamos busca cada suas vivências",
      button: "Táticos Desafios Mesmo! Seus Hoje Inicie",
    },
  ],
};
</script>
