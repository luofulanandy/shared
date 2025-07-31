<script setup lang="ts">
interface Props {
  title?: string;
  desc?: string;
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Popular Slot Games at 36t',
  desc: `36t.com Slots – The Perfect Combination of Graphics and Creativity\n\nThe  Slots games available at 36t.comrepresent an extraordinary fusion of graphical innovation and thematic creativity, offering players an immersive and captivating entertainment experience. Each  title is meticulously designed with high-quality 3D graphics, fluid animations and immersive sound effects, transforming each spin into a true visual journey. Diverse themes – ranging from oriental adventures and mythology to royal feasts and enchanted sweets – are treated with cinematic attention, ensuring that no two games feel the same. Creative diversity is reflected in titles such as The Queen's Banquet, Mahjong Ways 2, Candy Bonanza and Fortune Tiger, all available in the 36t.com slots section, which captivate players not only with their visuals, but also with their engaging mechanics and fluid gameplay.`
});
</script>

<template>
  <section class="mb-12 px-4 py-8 bg-white rounded-xl shadow text-center max-w-3xl mx-auto">
    <h2 class="text-2xl font-extrabold mb-4 text-gray-900">{{ props.title }}</h2>
    <p class="text-gray-700 text-lg whitespace-pre-line">
      {{ props.desc }}
    </p>
  </section>
</template> 