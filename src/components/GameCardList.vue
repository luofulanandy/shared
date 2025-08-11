<template>
  <div
    v-for="({ imgUrl, title, tag, alt }, index) in list"
    :key="index"
    class="w-full max-w-[220px] bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg shadow border border-primary/20 overflow-hidden hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col mx-auto"
  >
    <div
      class="relative flex items-center justify-center overflow-hidden h-50 bg-white"
    >
      <img
        :src="imgUrl"
        :alt="alt"
        class="w-full h-full object-contain"
        loading="lazy"
      />
      <span
        v-if="tag"
        class="absolute top-1 left-1 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md uppercase tracking-wide bg-primary"
      >
        {{ tag }}
      </span>
    </div>
    <div class="flex-1 flex flex-col p-2 bg-white">
      <div class="text-xs font-extrabold text-primary mb-1 leading-tight">
        {{ title }}
      </div>
      <Button
        class="inline-block mt-auto text-white font-semibold py-1 px-2 rounded shadow hover:brightness-110 transition-colors duration-200 text-center text-xs"
        @click="$emit('onClick', index)"
      >
        {{ index % 2 === 0 ? btnText[0] : btnText[1] }}
      </Button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  list: {
    type: Array,
    required: true,
  },
});
defineEmits(["onClick"]);
const btnText = ["Saiba Mais", "Participar"];
</script>
