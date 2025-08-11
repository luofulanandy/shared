<script setup>
defineProps({ alignmentClass: { type: String, default: "" } });
</script>

<template>
  <div class="text-center">
    <section id="politica-privacidade" class="py-5" :class="alignmentClass">
      <h2 class="text-2xl text-yellow-300">Regras de Privacidade</h2>
      <p>
        Sua privacidade é prioridade na 5500bet. Seus dados pessoais são mantidos em
        total sigilo e utilizados apenas para aprimorar nossos serviços,
        proporcionando uma experiência ainda melhor para você. Sua privacidade é
        prioridade na 5500bet. Seus dados pessoais são mantidos em total sigilo e
        utilizados apenas para aprimorar nossos serviços, proporcionando uma
        experiência ainda melhor para você.
      </p>
    </section>
    <section id="termos-condicoes" class="py-5" :class="alignmentClass">
      <h2 class="text-2xl text-yellow-300">Regras e Condições</h2>
      <p>
        Ao acessar a 5500bet, você aceita todas as regras e políticas da
        plataforma. Leia atentamente as condições para garantir o uso correto
        dos nossos serviços. O descumprimento pode acarretar restrições ou
        bloqueio da conta.
      </p>
    </section>
  </div>
</template>
