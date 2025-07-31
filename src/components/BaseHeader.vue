<template>
  <header class="header">
    <div class="container">
      <!-- LOGO -->
      <RouterLink to="/" class="logo">
        <img src="" alt="P5 Logo" />
      </RouterLink>

      <!-- 桌機版主導覽 -->
      <nav class="desktop-nav">
        <RouterLink v-for="item in links" :key="item.to" :to="item.to" class="nav-link">{{ item.label }}</RouterLink>
      </nav>

      <!-- 桌機版 Action -->
      <div class="actions">
        <RouterLink to="/login" class="btn-primary">Login</RouterLink>
        <RouterLink to="#" class="btn-primary">Registrar</RouterLink>
      </div>

      <!-- 漢堡按鈕 -->
      <button class="burger" @click="navOpen = !navOpen" aria-label="Toggle Menu">
        <span></span><span></span><span></span>
      </button>
    </div>

    <!-- 行動版下拉區（過渡動畫）-->
    <transition name="slide">
      <nav v-if="navOpen" class="mobile-nav">
        <RouterLink v-for="item in links" :key="item.to" :to="item.to" class="mobile-link" @click="navOpen = false">{{ item.label }}</RouterLink>
        <!-- <div class="mobile-actions">
          <RouterLink to="/login" class="btn-primary w-full">Login</RouterLink>
          <RouterLink to="/register" class="btn-primary w-full">Registrar</RouterLink>
        </div> -->
      </nav>
    </transition>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const navOpen = ref(false)

const links = [
  { label: 'Home', to: '/' },
  { label: 'Cassino', to: '/cassino' },
  { label: 'Login', to: '/login' },
  { label: 'Slots', to: '/slots' },
  { label: 'Esportes', to: '/esportes' },
  { label: 'Ao Vivo', to: '/ao-vivo' },
  { label: 'Promoções', to: '/promocoes' },
  { label: 'VIP', to: '/vip' },
  { label: 'App', to: '/app' }
]
</script>

<style scoped>
/***** Layout *****/
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--p5-bg);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0.75rem 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.logo img {
  max-width: 48px;
  object-fit: contain;
}

/***** Desktop nav *****/
.desktop-nav {
  display: flex;
  gap: 1.25rem;
}
.nav-link {
  color: var(--p5-text);
  text-decoration: none;
  font-size: var(--fs-base);
}
.nav-link:hover {
  color: var(--p5-primary);
}
.actions {
  display: flex;
  gap: 0.5rem;
}

/***** Burger *****/
.burger {
  display: none;
  flex-direction: column;
  gap: 4px;
  background: transparent;
  border: none;
  cursor: pointer;
}
.burger span {
  width: 24px;
  height: 3px;
  background: var(--p5-text);
  transition: transform 0.25s, opacity 0.25s;
}
/* Burger animation */
.burger span:nth-child(1) {
  transform-origin: top left;
}
.burger span:nth-child(3) {
  transform-origin: bottom left;
}

.burger.open span:nth-child(1) {
  transform: rotate(45deg) translateY(5px);
}
.burger.open span:nth-child(2) { opacity: 0; }
.burger.open span:nth-child(3) {
  transform: rotate(-45deg) translateY(-5px);
}

/***** Mobile nav *****/
.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
  background: var(--p5-bg);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}
.mobile-link {
  color: var(--p5-text);
  text-decoration: none;
  font-size: var(--fs-lg);
}
.mobile-link:hover { color: var(--p5-primary); }
.mobile-actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 0.5rem;
}
.w-full { width: 100%; }

/***** Slide transition *****/
.slide-enter-active,
.slide-leave-active { transition: max-height 0.1s ease; }
.slide-enter-from,
.slide-leave-to { max-height: 0; }
.slide-enter-to,
.slide-leave-from { max-height: 380px; }

/***** Breakpoints *****/
@media (max-width: 768px) {
  .desktop-nav,
  .actions.desktop-only { display: none; }
  .burger { display: flex; }
}
@media (min-width: 769px) {
  .mobile-nav { display: none; }
}
</style>
