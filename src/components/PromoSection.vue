<script setup lang="ts">
import { Button } from "@/components/ui/button";
</script>

<template>
  <section class="pt-24 pb-4 bg-white">
    <div class="container mx-auto px-4">
      <div class="flex flex-col lg:flex-row items-center">
        <!-- Logo SVG Left -->
        <div class="w-full lg:w-1/2 mb-8 lg:mb-0 flex justify-center hover:scale-110 transition">
          <a
            href=""
            target="_blank"
            rel="nofollow noopener"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="180" height="180">
              <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style="stop-color:#00FFD0;stop-opacity:1" />
                  <stop offset="50%" style="stop-color:#FF00A8;stop-opacity:1" />
                  <stop offset="100%" style="stop-color:#FFD700;stop-opacity:1" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge> 
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <rect width="32" height="32" rx="0" fill="rgb(126, 13, 136)" filter="url(#glow)"/>
              <text x="16" y="25" font-family="Arial, sans-serif" font-size="22" font-weight="bold" text-anchor="middle" fill="white" filter="url(#glow)">j1</text>
            </svg>
          </a>
        </div>
        <!-- Text Right -->
        <div class="w-full lg:w-1/2 flex flex-col items-start">
          <h1 class="text-3xl font-bold mb-4 text-gray-900">
            j1: Plataforma Confiável de Apostas do Brasil
          </h1>
          <p class="mb-6 text-lg text-gray-700">
            Junte-se à j1, a plataforma de apostas mais inovadora do Brasil! Aproveite bônus exclusivos ao se cadastrar e em cada recarga. Experimente uma experiência segura, rápida e cheia de vantagens para apostadores de todos os níveis.
          </p>
          <a
            href=""
            target="_blank"
            rel="nofollow noopener"
          >
            <button class="bg-primary hover:brightness-110 text-white font-semibold py-3 px-8 rounded-lg shadow transition duration-200">
              CADASTRE-SE
            </button>
          </a>
        </div>
      </div>
    </div>
  </section>
</template> 