<template>
  <div class="container main py-8">
    <p class="title text-center mb-4 text-xl font-bold text-yellow-300">
      J1 - a melhor plataforma de apostas esportivas para os jogadores
    </p>
    <p class="text-center mb-8 text-base text-white">
      Uma das melhores plataformas de apostas esportivas do Brasil, a J1 oferece um livro de apostas esportivas profundo que inclui vários esportes e opções de apostas, como apostas pré-jogo e em jogo. Essa casa de apostas oferece a mais alta oferta no mercado de apostas - desde os esportes tradicionais, passando pelas apostas em esportes virtuais, até as mais recentes no mercado - apostas em e-sports.
    </p>
    <ul class="flex flex-col md:flex-row gap-6 justify-center">
      <li class="flex-1">
        <div class="box h-full bg-gray-800 rounded-xl shadow p-6 flex flex-col items-center">
          <div class="flex items-center mb-3">
            <Trophy class="w-10 h-10 text-yellow-300 mr-3" />
            <span class="font-semibold text-lg text-yellow-300">Apostas em esportes</span>
          </div>
          <p class="text-white text-sm">
            Na J1, somos especializados em oferecer uma experiência de apostas de alto nível a todos os fãs de esportes! Nossa plataforma de apostas esportivas permite que você faça apostas em seus times e atletas favoritos em diversos esportes, incluindo futebol, basquete, beisebol, hóquei em campo e muito mais.
          </p>
        </div>
      </li>
      <li class="flex-1">
        <div class="box h-full bg-gray-800 rounded-xl shadow p-6 flex flex-col items-center">
          <div class="flex items-center mb-3">
            <MonitorPlay class="w-10 h-10 text-yellow-300 mr-3" />
            <span class="font-semibold text-lg text-yellow-300">Esportes virtuais</span>
          </div>
          <p class="text-white text-sm">
            No entanto, quando se trata de apostas esportivas virtuais, a J1 tem algo totalmente diferente para oferecer aos jogadores. Os jogadores podem experimentar a emoção de eventos esportivos ao vivo. Você pode assistir e apostar em futebol virtual, corridas de cavalos virtuais, corridas de cães virtuais e muito mais.
          </p>
        </div>
      </li>
      <li class="flex-1">
        <div class="box h-full bg-gray-800 rounded-xl shadow p-6 flex flex-col items-center">
          <div class="flex items-center mb-3">
            <Gamepad2 class="w-10 h-10 text-yellow-300 mr-3" />
            <span class="font-semibold text-lg text-yellow-300">E-sports</span>
          </div>
          <p class="text-white text-sm">
            Aqui também oferecemos muitas competições de esportes eletrônicos que estão recebendo cada vez mais atenção, incluindo Dota 2, League of Legends e Counter-Strike: Global Offensive. Fornecemos probabilidades para alguns dos maiores eventos e ligas com mais mercados e opções de apostas do que qualquer outra empresa.
          </p>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { Trophy, MonitorPlay, Gamepad2 } from 'lucide-vue-next';
</script>

<style scoped>
.container.main {
  max-width: 1100px;
  margin-left: auto;
  margin-right: auto;
}
</style> 