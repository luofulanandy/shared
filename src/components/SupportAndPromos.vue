<script setup>
defineProps({ sectionClass: { type: String, default: '' } });
</script>

<template>
  <section id="suporte" :class="sectionClass">
    <div class="container mx-auto px-4">
      <h2 class="section-title text-2xl font-bold text-primary mb-2">Suporte &amp; Pagamentos J1.com</h2>
      <p class="text-white">
        O J1.com oferece atendimento em português via chat 24 horas, além de processar depósitos com cartão, boleto e <em>Pix Imediato</em>. Com tecnologia avançada de segurança, J1.com protege todas as transações e disponibiliza relatórios de jogo responsável para usuários brasileiros, garantindo praticidade e confiança em cada operação.
      </p>
    </div>
  </section>

  <section id="promos" :class="sectionClass">
    <div class="container mx-auto px-4">
      <h2 class="section-title text-2xl font-bold text-primary mb-2"> Promoções Imperdíveis J1.com</h2>
      <p class="text-white">
        Cadastre-se agora na J1.com e ganhe 150 giros grátis, 100% de bônus no primeiro depósito e acesso ao Clube VIP J1. Todas as segundas-feiras, os jogadores J1 acumulam Cashback Turbo de até 50% sobre apostas não vencedoras, aproveitando benefícios exclusivos toda semana.
      </p>
    </div>
  </section>
</template> 