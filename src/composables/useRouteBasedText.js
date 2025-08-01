import { computed } from "vue";
import { useRoute } from "vue-router";
import { routeTextMap, keyword } from "../data.js";

export function useRouteBasedText() {
  const route = useRoute();
  const path = route.path.replace(keyword + "-", "");
  // 避免正式環境產生路徑問題，例如 /path/
  const formattedPath = path === "/" ? path : path.replace(/\/$/, "");
  return routeTextMap[formattedPath];
}
