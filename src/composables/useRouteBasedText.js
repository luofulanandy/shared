import { computed } from "vue";
import { useRoute } from "vue-router";
import { routeTextMap, keyword } from "../data.js";

export function useRouteBasedText() {
  const route = useRoute();
  const path = route.path.replace(keyword + "-", "").replace(/\/$/, "");
  console.log(path);
  return routeTextMap[path];
}
