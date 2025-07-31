import { ref } from "vue";
import imgs from "../../public/img";
import { useRoute } from "vue-router";
// get current route
const route = window.location.pathname;
export function useCardList({ startIdx = 0, count = 10 } = {}) {
  const list = ref(
    Array.from({ length: count }, (_, i) => ({
      imgUrl: imgs[i + startIdx],
      alt: `3ss card ${i + 1} ${route}`,
      tag: i % 2 === 0 ? "NOVO" : "HOT",
    }))
  );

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