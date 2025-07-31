<template>
  <div>
    <!-- Hero -->
    <section class="hero-banner text-white d-flex align-items-center justify-content-center text-center"
      style="height: 90vh; background: url('/images/slots-hero.png') center/cover no-repeat;">
      <div class="container">
        <h1 class="display-3 fw-bold text-glow">Caça-níqueis</h1>
        <p class="lead">Descubra os jogos mais emocionantes e coloridos!</p>
        <router-link to="#" class="btn neon-button btn-lg mt-4">Jogar Agora</router-link>
      </div>
    </section>

    <!-- Game Grid -->
    <section class="py-5 bg-dark text-white">
      <div class="container">
        <h2 class="text-center fw-bold text-glow mb-5">🎰 Jogos Populares</h2>
        <div class="row g-4">
          <div class="col-md-4" v-for="(slot, i) in slots" :key="i">
            <div class="card bg-transparent border-0 shadow-lg h-100">
              <img :src="slot.image" :alt="slot.title" class="card-img-top rounded" />
              <div class="card-body text-center">
                <h5 class="card-title text-glow">{{ slot.title }}</h5>
                <router-link to="#" class="btn neon-button mt-3">Jogar Agora</router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Destaque -->
    <section class="py-5 bg-gradient-dark text-white">
      <div class="container text-center">
        <h2 class="fw-bold text-glow mb-4">🎰 Jogo em Destaque</h2>
        <img src="/images/slots1.png" alt="Slot em Destaque" class="img-fluid rounded shadow mb-3" style="max-height: 300px;" />
        <p class="lead">Experimente o clássico 777 com gráficos vibrantes e rodadas bônus incríveis! Ideal para todos os jogadores.</p>
        <router-link to="#" class="btn neon-button mt-2">Jogar Agora</router-link>
      </div>
    </section>

    <!-- Benefícios -->
    <section class="py-5 text-white bg-dark">
      <div class="container">
        <h2 class="text-center fw-bold text-glow mb-5">🔥 Benefícios de Jogar Slots</h2>
        <div class="row g-4">
          <div class="col-md-4 text-center">
            <i class="bi bi-lightning-charge text-accent fs-1 mb-2"></i>
            <h5 class="fw-bold">Rodadas Rápidas</h5>
            <p>Ganhe instantaneamente com jogos de alta velocidade e fácil jogabilidade.</p>
          </div>
          <div class="col-md-4 text-center">
            <i class="bi bi-stars text-accent fs-1 mb-2"></i>
            <h5 class="fw-bold">Visual Incrível</h5>
            <p>Desfrute de animações e efeitos sonoros envolventes que elevam a experiência.</p>
          </div>
          <div class="col-md-4 text-center">
            <i class="bi bi-trophy text-accent fs-1 mb-2"></i>
            <h5 class="fw-bold">Jackpots Diários</h5>
            <p>Participe de jogos com prêmios acumulativos e grandes chances de ganhar.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Jackpots -->
    <section class="py-5 text-white bg-neon">
      <div class="container text-center">
        <h2 class="fw-bold text-glow mb-4">💎 Jackpots Progressivos</h2>
        <p class="lead mb-3">Toda rodada aumenta o prêmio! Quanto mais jogadores, maior o jackpot!</p>
        <h3 class="display-4 fw-bold text-warning">💰 R$ 128.759,00</h3>
        <router-link to="#" class="btn neon-button mt-3">Tente a Sorte</router-link>
      </div>
    </section>

    <!-- Como Jogar -->
    <section class="py-5 bg-dark text-white">
      <div class="container">
        <h2 class="text-center fw-bold text-glow mb-5">🎯 Como Jogar Slots</h2>
        <div class="row g-4">
          <div class="col-md-3 text-center">
            <span class="badge bg-accent fs-4 px-3 py-2 rounded-pill mb-2">1</span>
            <h6 class="fw-bold">Escolha um Jogo</h6>
            <p>Selecione entre centenas de caça-níqueis com temas variados.</p>
          </div>
          <div class="col-md-3 text-center">
            <span class="badge bg-accent fs-4 px-3 py-2 rounded-pill mb-2">2</span>
            <h6 class="fw-bold">Defina sua Aposta</h6>
            <p>Escolha o valor que deseja apostar em cada rodada.</p>
          </div>
          <div class="col-md-3 text-center">
            <span class="badge bg-accent fs-4 px-3 py-2 rounded-pill mb-2">3</span>
            <h6 class="fw-bold">Gire os Rolos</h6>
            <p>Clique no botão para iniciar o jogo e torça por uma combinação vencedora.</p>
          </div>
          <div class="col-md-3 text-center">
            <span class="badge bg-accent fs-4 px-3 py-2 rounded-pill mb-2">4</span>
            <h6 class="fw-bold">Ganhe Recompensas</h6>
            <p>Conquiste bônus, giros grátis e jackpots incríveis!</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const slots = [
  { image: '/images/slots1.png', title: 'Clássico 777' },
  { image: '/images/slots2.png', title: 'Mistérios do Egito' },
  { image: '/images/slots3.png', title: 'Fortuna Encantada' }
]
</script>

<style scoped>
.text-glow {
  text-shadow: 0 0 8px #ff00ff, 0 0 12px #00f0ff;
  background: linear-gradient(to right, #ff00ff, #00f0ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.bg-neon {
  background: radial-gradient(circle, #1a103d, #2d1b5f);
}
.neon-button {
  background-color: #ff0099;
  border: none;
  color: #fff;
  padding: 0.6rem 1.5rem;
  font-weight: bold;
  border-radius: 2rem;
  box-shadow: 0 0 10px #ff0099, 0 0 20px #00f0ff;
  transition: 0.3s;
}
.neon-button:hover {
  box-shadow: 0 0 20px #ff0099, 0 0 30px #00f0ff;
  transform: scale(1.05);
}
</style>
