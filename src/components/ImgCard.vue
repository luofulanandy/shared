<script setup lang="ts">
interface Props {
  imgUrl: string;
  alt: string;
}
const props = defineProps<Props>();
</script>
<template>
  <div class="flex justify-center  sm:w-[450px] sm:h-[400px] w-full h-full mx-auto"> 
    <img :src="props.imgUrl" :alt="props.alt" class="w-full h-full object-fit rounded-2xl bg-white" />
  </div>
</template> 