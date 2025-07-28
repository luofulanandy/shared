<script setup lang="ts">
const ldJson = JSON.parse(document.getElementById("j1-ldjson").textContent);
</script>

<template>
  <footer class="flex justify-center text-center text-white py-5 mx-[20vw]">
    <div>
      <img
        src="/logo/J1.com.png"
        alt="Logo J1.com no rodapé"
        width="100px"
        height="100px"
        class="mx-auto my-2"
      />
      <div>{{ ldJson.headline }}</div>
      <small
        >Rua Haddock Lobo, 595 – Cerqueira César, CEP 01414-001, São Paulo - SP,
        Brasil</small
      ><br />
      <small>© 2025 J1.com — Todos os direitos reservados.</small>
    </div>
  </footer>
</template>
