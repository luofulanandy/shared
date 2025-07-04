<template>
  <div class="max-w-3xl mx-auto my-4">
    <div 
      class="bg-gray-800 border border-gray-200 rounded-xl shadow-xl text-white cursor-pointer transition-all duration-200"
      @click="toggleCollapse"
    >
      <div class="px-4 py-4 flex justify-between items-center">
        <h2 class="text-lg font-bold text-yellow-300">{{ title }}</h2>
        <svg 
          class="w-5 h-5 text-yellow-300 transition-transform duration-200"
          :class="{ 'rotate-180': !isCollapsed }"
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </div>
      
      <div 
        v-show="!isCollapsed"
        class="px-4 pb-4 border-t border-gray-700"
      >
        <div class="pt-4 text-sm">
          <slot>
            <ul class="list-disc pl-5 space-y-2">
              <li>Promoções válidas apenas para novos usuários cadastrados na j1.</li>
              <li>O bônus de 100% até R$2.000 é concedido no primeiro depósito, sujeito a requisitos de apostas.</li>
              <li>Os giros grátis são válidos apenas para jogos selecionados e devem ser utilizados em até 7 dias após o recebimento.</li>
              <li>O cashback de 8% é calculado sobre as perdas líquidas da primeira semana.</li>
              <li>Reservamo-nos o direito de alterar ou encerrar promoções sem aviso prévio.</li>
              <li>Consulte os termos completos no site antes de participar das promoções.</li>
            </ul>
          </slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Props
const props = defineProps({
  title: {
    type: String,
    default: 'Termos e Condições'
  },
  initiallyCollapsed: {
    type: Boolean,
    default: false
  }
})

// Reactive state
const isCollapsed = ref(props.initiallyCollapsed)

// Methods
const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value
}
</script> 