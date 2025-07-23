<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { useRouter, useRoute } from "vue-router";
import { onMounted, reactive } from "vue";
const router = useRouter();
const route = useRoute();
function navigate() {
  router.push(route.fullPath);
}

interface NavItem {
  label: string;
  isActive: boolean;
  route?: string;
}
const routes = router.getRoutes();
const navItems: NavItem[] = reactive(
  routes.map((route) => ({
    label: route.path,
    isActive: false,
    route: route.path,
  }))
  //   [
  //   // { label: "promoções", isActive: false, route: "/promoções" },
  //   { label: "sobre", isActive: false, route: "/sobre" },
  //   { label: "baixar", isActive: false, route: "/baixar" },
  // ]
);

const onNavItemClick = (item) => {
  if (item.route) {
    router.push(item.route);
  }
  if (item.isActive) return;
  navItems.forEach((navItem) => {
    if (navItem.label === item.label) {
      navItem.isActive = !navItem.isActive;
    } else {
      navItem.isActive = false;
    }
  });
};

onMounted(() => {
  navItems.forEach((navItem) => {
    if (
      navItem.route ===
      decodeURIComponent(window.location.pathname).replace(".html", "")
    ) {
      navItem.isActive = true;
    }
  });
});
</script>

<template>
  <header
    class="fixed w-full bg-black mx-auto z-40 px-[10px] sm:px-[15vw] flex justify-between items-center py-2 shadow-md"
  >
    <!-- Left: Logo -->
    <a
      href="/"
      class="flex items-center text-primary font-bold text-lg sm:text-xl lg:text-2xl transition-all duration-300 w-[100px] h-[100px]"
    >
      <img src="/img/J1.com.png" alt="J1Game Portal" class="w-full h-full" />
    </a>
    <!-- Center: Navigation -->
    <nav class="flex gap-4 items-center mx-4">
      <button
        v-for="item in navItems"
        :key="item.label"
        type="button"
        class="flex flex-row items-center gap-1 px-3 py-1 rounded-md text-sm font-medium focus:outline-none transition-colors duration-200"
        :class="item.isActive ? 'text-primary' : 'text-white'"
        @click="onNavItemClick(item)"
      >
        <span class="capitalize">{{ item.label }}</span>
      </button>
    </nav>
    <!-- Right: Auth Buttons -->
    <div class="flex gap-2 items-center">
      <Button
        variant="default"
        class="text-xs sm:text-sm font-medium bg-secondary hover:scale-110 transition-all duration-300 shadow-lg"
        @click="navigate"
      >
        Login
      </Button>
      <Button
        variant="default"
        class="text-xs sm:text-sm font-medium transition-all hover:scale-110 duration-300 shadow-lg"
        @click="navigate"
      >
        Registrar
      </Button>
    </div>
  </header>
</template>

<style scoped>
.shadow-light {
  box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.085);
}
.shadow-dark {
  box-shadow: inset 0 0 5px rgba(255, 255, 255, 0.141);
}
</style>
