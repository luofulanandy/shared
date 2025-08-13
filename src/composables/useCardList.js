import { ref } from "vue";
import imgs from "../../public/img";
import { useRoute } from "vue-router";
import { keyword } from "../data.js";
export function useCardList({ startIdx, count } = {}) {
  const route = useRoute();
  const getAltText = (index) => {
    const actualIndex = index + startIdx;

    // Specific alt text for certain indices
    switch (actualIndex) {
      // case 0:
      //   return "";
      default:
        return `68s card ${route.path
          .replaceAll("/", "")
          .replace(keyword + "-", "")}`;
    }
  };

  const list = ref(
    Array.from({ length: count }, (_, i) => ({
      imgUrl: imgs[i + startIdx],
      alt: getAltText(i),
      tag: i % 2 === 0 ? "NOVO" : "HOT",
    }))
  );
  list.value.forEach((item) => {
    console.log(item.alt);
  });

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
