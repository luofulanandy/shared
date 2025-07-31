<template>
  <div class="max-w-3xl mx-auto my-12 px-4 py-6 bg-gray-800 border border-gray-200 rounded-xl shadow-xl text-white text-sm">
    <h2 class="text-lg font-bold mb-3 text-yellow-300">Termos e Condições</h2>
    <div>
      <CollapsibleCard
        v-for="(term, idx) in terms"
        :key="idx"
        :title="term.title"
        :description="term.description"
      />
    </div>
  </div>
</template>

<script setup>
import CollapsibleCard from './CollapsibleCard.vue'

const terms = [
  {
    title: "Novos Usuários",
    description: "Promoções válidas apenas para novos usuários cadastrados na 36t."
  },
  {
    title: "Bônus de Depósito",
    description: "O bônus de 100% até R$2.000 é concedido no primeiro depósito, sujeito a requisitos de apostas."
  },
  {
    title: "Giros Grátis",
    description: "Os giros grátis são válidos apenas para jogos selecionados e devem ser utilizados em até 7 dias após o recebimento."
  },
  {
    title: "Cashback",
    description: "O cashback de 8% é calculado sobre as perdas líquidas da primeira semana."
  },
  {
    title: "Alterações de Promoções",
    description: "Reservamo-nos o direito de alterar ou encerrar promoções sem aviso prévio."
  },
  {
    title: "Termos Completos",
    description: "Consulte os termos completos no site antes de participar das promoções."
  }
]
</script> 