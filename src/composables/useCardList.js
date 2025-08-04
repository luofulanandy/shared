import { ref } from "vue";
import imgs from "../../public/img";
import { useRoute } from "vue-router";

export function useCardList({ startIdx = 0, count = 10 } = {}) {
  const route = useRoute();
  
  const list = ref(
    Array.from({ length: count }, (_, i) => ({
      imgUrl: imgs[i + startIdx],
      alt: `55c card ${i + 1} ${route.path.replace("/", "")}`,
      tag: i % 2 === 0 ? "NOVO" : "HOT",
    }))
  );
  console.log(list.value);

  const handleCardAction = (index) => {
    // Handle card action - you can customize this based on your needs
    // console.log(`Card ${index} clicked`);
    // Example: router.push(`/promotion/${index}`);
  };

  return {
    list,
    handleCardAction,
  };
} 