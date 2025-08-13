<template>
  <div class="w-full max-w-6xl mx-auto px-4 mb-8">
    <div class="relative w-full" :style="{ paddingBottom: aspectRatio }">
      <iframe 
        :src="src"
        :title="title"
        class="absolute top-0 left-0 w-full h-full border-0 rounded-lg shadow-lg"
        :allowfullscreen="allowFullscreen"
        :loading="loading"
        :frameborder="frameborder"
      ></iframe>
      <!-- Mask to hide top portion of iframe if needed -->
      <div 
        v-if="showMask" 
        class="iframe-mask"
        :style="{ height: maskHeight }"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  src: string
  title?: string
  aspectRatio?: string
  allowFullscreen?: boolean
  loading?: 'lazy' | 'eager'
  frameborder?: string
  showMask?: boolean
  maskHeight?: string
}

withDefaults(defineProps<Props>(), {
  title: 'Embedded Content',
  aspectRatio: '56.25%', // 16:9 aspect ratio
  allowFullscreen: true,
  loading: 'lazy',
  frameborder: '0',
  showMask: false,
  maskHeight: '100px'
})
</script>

<style scoped>
.iframe-mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  background: #1a1a1a; /* Dark background to match your theme */
  pointer-events: none;
  z-index: 10;
  border-radius: 8px 8px 0 0; /* Match the iframe's top border radius */
}
</style>
