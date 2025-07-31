<template>
  <!-- HERO 區 (滿版) -->
  <section class="hero">
    <div class="hero-inner">
      <h1 class="hero-title">Cassino Ao Vivo</h1>
      <router-link to="#" class="btn-cta">Entrar na Mesa</router-link>
    </div>
  </section>

  <!-- Cassino Mesa 列表 -->
  <section class="casino-section container">
    <h2 class="section-title">🎲 Mesas Populares</h2>
    <div class="game-grid">
      <article v-for="(table, i) in tables" :key="i" class="game-card">
        <img :src="table.img" :alt="table.name" class="game-img" />
        <h3 class="game-name">{{ table.name }}</h3>
      </article>
    </div>
  </section>

  <!-- 文字敘述 / SEO 區塊 -->
  <section class="casino-text container">
    <h2 class="section-title">Experiência Imersiva de Cassino ao Vivo</h2>
    <p>
      Na <strong>P5.com</strong>, nosso <strong>cassino ao vivo</strong> traz a verdadeira atmosfera de Las Vegas diretamente para a tela do seu dispositivo. Com dealers reais, streaming em alta definição e mesas de <em>Roleta</em>, <em>Blackjack</em>, <em>Baccarat</em> e <em>Pôquer</em>, você desfruta de uma experiência de jogo autêntica e interativa. Nosso estúdio utiliza tecnologia de ponta para garantir transmissão contínua, áudio claro e múltiplas câmeras que capturam cada movimento da bola na roleta e cada carta virada na mesa.
    </p>
    <p>
      Além disso, oferecemos <strong>promoções exclusivas para Cassino Ao Vivo</strong>, como bônus de recarga, cashback em perdas e torneios de roleta com prêmios acumulados. A segurança da plataforma é garantida por criptografia SSL e sistemas de auditoria independentes, certificando a justiça de cada jogo. Seja você um apostador veterano ou esteja dando as primeiras fichas, a P5.com oferece limites flexíveis, mesas VIP e dealer em português para que todos se sintam bem‑vindos.
    </p>
  </section>
</template>

<script setup>
// 模擬資料
const tables = [
  { name: 'Roleta Europeia',   img: '/images/roleta.png' },
  { name: 'Blackjack Platinum', img: '/images/blackjack.png' },
  { name: 'Baccarat Speed',    img: '/images/baccarat.png' },
  { name: 'Texas Hold’em',     img: '/images/poker.png' }
]
</script>

<style scoped>


/* HERO */
.hero{
  background: url('/public/images/cassino-hero.png');
}

.btn-cta {
  display: inline-block;
  background: var(--p5-primary);
  color: #fff;
  padding: 0.8rem 1.8rem;
  border-radius: 8px;
  font-weight: bold;
  text-decoration: none;
}
.btn-cta:hover {
  opacity: 0.9;
}

/* Cassino 列表 */
.casino-section {
  padding: 3rem 0;
}
.section-title {
  text-align: center;
  color: var(--p5-primary);
  font-size: var(--fs-xl);
  margin-bottom: 2rem;
}
.game-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}
.game-card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  text-align: center;
  padding: 1rem;
  transition: transform 0.25s ease;
}
.game-card:hover { transform: translateY(-4px); }
.game-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 0.75rem;
}
.game-name {
  color: var(--p5-primary);
  font-size: var(--fs-lg);
  margin: 0;
}

/* SEO 文字區塊 */
.casino-text {
  padding: 3rem 1rem;
  line-height: 1.8;
  color: #444;
  background: #fff;
}
.casino-text p { margin-bottom: 1.25rem; }
</style>
