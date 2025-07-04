<template>
  <div class="my-2">
    <div
      class="bg-gray-800 border border-gray-200 rounded-xl shadow text-white px-4 py-3 flex justify-between items-center cursor-pointer hover:bg-gray-700"
      @click="toggle"
    >
      <span class="font-semibold text-yellow-300">{{ title }}</span>
      <svg
        class="w-5 h-5 text-yellow-300 transition-transform duration-200"
        :class="{ 'rotate-180': !collapsed }"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
      </svg>
    </div>
    <div v-show="!collapsed" class="px-4 pb-3 pt-2 text-sm border-t border-gray-700 rounded-b-xl">
      <slot>{{ description }}</slot>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  title: String,
  description: {
    type: String,
    default: ''
  },
  initiallyCollapsed: {
    type: Boolean,
    default: true
  }
})

const collapsed = ref(props.initiallyCollapsed)
const toggle = () => (collapsed.value = !collapsed.value)
</script> 