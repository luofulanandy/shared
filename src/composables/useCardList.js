import { ref } from "vue";
import imgs from "../../public/img";
import { useRoute } from "vue-router";

export function useCardList({ startIdx = 0, count = 10 } = {}) {
  const route = useRoute();
  
  const getAltText = (index) => {
    const actualIndex = index + startIdx;
    
    // Specific alt text for certain indices
    switch (actualIndex) {
      // case 10:
      //   return "79h exclusive game - Special slot machine";
      default:
        return `79h card ${index + 1} ${route.path.replace("/", "")}`;
    }
  };
  
  const list = ref(
    Array.from({ length: count }, (_, i) => ({
      imgUrl: imgs[i + startIdx],
      alt: getAltText(i),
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