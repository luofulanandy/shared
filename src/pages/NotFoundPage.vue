<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="text-center">
      <!-- 404 Icon -->
      <div class="mb-8">
        <AlertTriangle class="mx-auto h-24 w-24 text-red-500" />
      </div>
      
      <!-- 404 Text -->
      <h1 class="text-6xl font-bold text-gray-900 mb-4">404</h1>
      <h2 class="text-2xl font-semibold text-gray-700 mb-4">Page Not Found</h2>
      <p class="text-black mb-8 max-w-md mx-auto">
        The page you're looking for doesn't exist or has been moved.
      </p>
      
      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <button 
          @click="goBack" 
          class="flex items-center justify-center gap-2 px-6 py-3 bg-gray-600 text-black rounded-lg hover:bg-gray-700 transition-colors"
        >
          <ArrowLeft class="h-5 w-5" />
          Go Back
        </button>
        <button 
          @click="goHome" 
          class="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-black rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Home class="h-5 w-5" />
          Go Home
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { AlertTriangle, ArrowLeft, Home } from 'lucide-vue-next'
import { useRouter } from 'vue-router'

const router = useRouter()

const goBack = () => {
  router.go(-1)
}

const goHome = () => {
  router.push('/')
}
</script>
