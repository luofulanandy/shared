<script setup lang="ts">
interface Props {
  imgUrl: string;
}
const props = defineProps<Props>();
</script>
<template>
  <div class="flex justify-center  sm:w-[500px] sm:h-[400px] w-full h-full mx-auto"> 
    <img :src="props.imgUrl" alt="Showcase" class="w-full h-full object-fit rounded-2xl bg-white" />
  </div>
</template> 