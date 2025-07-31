import { computed } from "vue";
import { useRoute } from "vue-router";
import { routeTextMap } from "../data.js";

export function useRouteBasedText() {
  const route = useRoute();
  
  const h1 = computed(() => {
    const routePath = route.path;
    return routeTextMap[routePath]?.h1 || routeTextMap["/"].h1;
  });
  
  const h2 = computed(() => {
    const routePath = route.path;
    return routeTextMap[routePath]?.h2 || routeTextMap["/"].h2;
  });
  
  const meta = computed(() => {
    const routePath = route.path;
    return routeTextMap[routePath]?.meta || routeTextMap["/"].meta;
  });

  return {
    h1,
    h2,
    meta,
  };
} 