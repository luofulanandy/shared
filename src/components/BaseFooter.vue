<template>
  <footer class="footer">
    <div class="container">
      <div class="logo">P5</div>
      <div class="links">
        <a href="https://brblogonline.com/" target="_blank" aria-label="Blog BR"><i class="fa-solid fa-globe"></i></a>
        <a href="https://www.muitobomblogbr.com/" target="_blank" aria-label="Blog Muito Bom"><i class="fa-solid fa-globe"></i></a>
        <a href="https://www.youtube.com/@luofulan111" target="_blank" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
      </div>
      <div class="copy">© 2025 P5 Cassino. Todos os direitos reservados.</div>
    </div>
  </footer>
</template>

<script setup></script>

<style scoped>
.footer {
  background: var(--p5-bg);
  border-top: 1px solid rgba(255,255,255,0.1);
  padding: 1.5rem 1rem;
  color: var(--p5-text);
}
.container {
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}
.logo {
  font-size: var(--fs-lg);
  color: var(--p5-primary);
  font-weight: 700;
}
.links {
  display: flex;
  gap: 1rem;
  font-size: var(--fs-xl);
}
.links a { color: var(--p5-secondary); }
.copy { font-size: 0.875rem; opacity: 0.8; }
</style>
