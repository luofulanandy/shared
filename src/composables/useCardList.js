import { ref } from "vue";
import imgs from "../../public/img";
import { useRoute } from "vue-router";
import { keyword } from "../data.js";
export function useCardList({ startIdx, count } = {}) {
  const route = useRoute();
  const getAltText = (index) => {
    const actualIndex = index + startIdx;
    function getRandomGeneralAltText() {
      const generalAltTexts = [
        "jogos",
        "cassino ao vivo",
        "apostas ao vivo",
        "jogos emocionantes",
        "entretenimento online",
      ];
      return generalAltTexts[
        Math.floor(Math.random() * generalAltTexts.length)
      ];
    }

    return (
      `${keyword} ${route.path
        .replaceAll("/", "")
        .replace(keyword + "-", "")} ` + getRandomGeneralAltText()
    );
  };

  const list = ref(
    Array.from({ length: count }, (_, i) => ({
      imgUrl: imgs[i + startIdx],
      alt: getAltText(i),
      tag: i % 2 === 0 ? "NOVO" : "HOT",
    }))
  );
  // list.value.forEach((item) => {
  //   console.log(item.alt);
  // });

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
