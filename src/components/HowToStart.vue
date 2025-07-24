<template>
  <div class="box content rounded-xl py-6 my-12">
    <ul v-if="variant !== 'bulletList'" class="flex flex-col md:flex-row justify-center items-stretch gap-4">
      <li v-for="(step, idx) in steps" :key="idx" class="flex-1">
        <div class="flex flex-col items-center p-4">
          <component :is="step.icon" class="w-12 h-12 text-white mb-2" />
          <h2 class="font-bold text-lg text-yellow-300 mb-1 text-center">
            {{ step.title }}
          </h2>
          <p class="text-white text-center text-sm">{{ step.desc }}</p>
        </div>
      </li>
    </ul>
    <ul v-else class="pl-8 space-y-2 border border-white rounded-xl p-4">
      <li v-for="(step, idx) in steps" :key="idx">
        <span class="font-bold text-yellow-300">{{ step.title }}</span>
        <br />
        <span class="text-white text-sm">{{ step.desc }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup>
const props = defineProps({
  steps: {
    type: Array,
    required: true,
  },
  variant: {
    type: String,
    required: false,
    default: "default",
  },
});
const { steps, variant } = props;
</script>
