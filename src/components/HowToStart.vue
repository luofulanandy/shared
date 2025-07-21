<template>
  <div class="box bg-primary content rounded-xl py-6 my-12">
    <ul class="flex flex-col md:flex-row justify-center items-stretch gap-4">
      <li v-for="(step, idx) in steps" :key="idx" class="flex-1">
        <div class="flex flex-col items-center p-4">
          <component :is="step.icon" class="w-12 h-12 text-white mb-2" />
          <h2 class="font-bold text-lg text-yellow-300 mb-1 text-center">{{ step.title }}</h2>
          <p class="text-white text-center text-sm">{{ step.desc }}</p>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
const props = defineProps({
  steps: {
    type: Array,
    required: true
  }
})
const { steps } = props
</script> 