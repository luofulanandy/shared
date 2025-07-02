<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { useRouter, useRoute } from 'vue-router';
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
const navItems: NavItem[] = reactive([
  // { label: "Início", isActive: false, route: "/" },
  // { label: "Promoções", isActive: false, route: "/promotions" },
  // { label: "Sobre", isActive: false, route: "/about" },
  // { label: "Baixar", isActive: false, route: "/download" },
]);

const onNavItemClick = (item) => {
  if (item.route) {
    router.push(item.route);
  }
  if(item.isActive) return;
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
    if (navItem.route === window.location.pathname) {
      navItem.isActive = true;
    }
  });
});
</script>

<template>
  <header
    class="fixed w-full bg-black mx-auto z-40 flex justify-between items-center px-4 py-2 shadow-md"
  >
    <!-- Left: Logo -->
    <a
      href="/"
      class="flex items-center text-primary font-bold text-lg sm:text-xl lg:text-2xl transition-all duration-300"
    >
      <img src="../../public/img/image.svg" alt="j1Game Portal" class="h-8 w-auto sm:h-10 lg:h-12 mr-2" />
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
        <span>{{ item.label }}</span>
      </button>
    </nav>
    <!-- Right: Auth Buttons -->
    <div class="flex gap-2 items-center">
      <Button 
        variant="outline" 
        class="text-xs sm:text-sm font-medium border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300" 
        @click="navigate"
      >
        Entrar
      </Button>
      <Button 
        variant="default" 
        class="text-xs sm:text-sm font-medium bg-gradient-to-r from-primary to-secondary text-white hover:from-secondary hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl" 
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