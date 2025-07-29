<script setup lang="ts">
const ldJson = JSON.parse(document.getElementById("3ss-ldjson").textContent);
</script>

<template>
  <footer class="flex justify-center text-center text-white py-5 mx-[20vw]">
    <div>
      <img
        src="/logo/3ss.com.png"
        alt="Logo 3ss.com no rodapé"
        width="100px"
        height="100px"
        class="mx-auto my-2"
      />
      <div>{{ ldJson.headline }}</div>
      <small
        >Rua Haddock Lobo, 595 – Cerqueira César, CEP 01414-001, São Paulo - SP,
        Brasil</small
      ><br />
      <small>© 2025 3ss.com — Todos os direitos reservados.</small>
    </div>
  </footer>
</template>
