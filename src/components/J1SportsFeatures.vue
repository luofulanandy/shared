<template>
  <div class="container main py-8">
    <h2 class="title text-center mb-4 text-xl font-bold text-yellow-300">
      J1.com— sua plataforma definitiva de apostas esportivas
    </h2>
    <p class="text-center mb-8 text-base text-white">
      A J1.comé referência em apostas esportivas no Brasil, com uma oferta
      completa de esportes, apostas pré-jogo e ao vivo. Aposte nos esportes
      tradicionais, experimente os virtuais e descubra o universo dos e-sports —
      tudo em um só lugar!
    </p>
    <ul class="flex flex-col md:flex-row gap-6 justify-center text-start">
      <li class="flex-1">
        <div
          class="box h-full bg-gray-800 rounded-xl shadow p-6 flex flex-col items-start"
        >
          <div class="flex items-center mb-3">
            <Trophy class="w-10 h-10 text-yellow-300 mr-3" />
            <span class="font-semibold text-lg text-yellow-300"
              >Apostas em esportes</span
            >
          </div>
          <p class="text-white text-sm">
            Aposte nos seus esportes favoritos, como futebol, basquete, beisebol
            e muito mais. Torça, vibre e ganhe com a J1!
          </p>
        </div>
      </li>
      <li class="flex-1">
        <div
          class="box h-full bg-gray-800 rounded-xl shadow p-6 flex flex-col items-start"
        >
          <div class="flex items-center mb-3">
            <Activity class="w-10 h-10 text-yellow-300 mr-3" />
            <span class="font-semibold text-lg text-yellow-300"
              >Esportes virtuais</span
            >
          </div>
          <p class="text-white text-sm">
            Sinta a adrenalina dos esportes virtuais! Aposte em futebol virtual,
            corridas de cavalos, corridas de cães e outros eventos simulados em
            tempo real.
          </p>
        </div>
      </li>
      <li class="flex-1">
        <div
          class="box h-full bg-gray-800 rounded-xl shadow p-6 flex flex-col items-start"
        >
          <div class="flex items-center mb-3">
            <Gamepad2 class="w-10 h-10 text-yellow-300 mr-3" />
            <span class="font-semibold text-lg text-yellow-300">E-sports</span>
          </div>
          <p class="text-white text-sm">
            Mergulhe no universo dos e-sports! Aposte em grandes torneios de
            Dota 2, League of Legends, CS:GO e muito mais, com as melhores odds
            do mercado.
          </p>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
</script>

<style scoped>
.container.main {
  max-width: 1100px;
  margin-left: auto;
  margin-right: auto;
}
</style>
