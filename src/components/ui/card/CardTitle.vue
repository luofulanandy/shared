<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <h2
    :class="
      cn('text-2xl font-semibold leading-none tracking-tight text-yellow-300', props.class)
    "
  >
    <slot />
  </h2>
</template>
