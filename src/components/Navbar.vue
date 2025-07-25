<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { useRouter, useRoute } from "vue-router";
import { onMounted, reactive, ref } from "vue";
import { toAscii } from "@/utils/global";
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/vue";
import { Menu, X } from "lucide-vue-next";

const router = useRouter();
const route = useRoute();

function navigate() {
  router.push(route.fullPath);
}

interface NavItem {
  name: string;
  isActive: boolean;
  route?: string;
}

const routes = router.getRoutes();
// console.log(Array.from(routes));
const navItems: NavItem[] = reactive(
  routes
    .filter((route) => route.meta.showNav)
    .map((route) => ({
      name:
        typeof route.name === "string"
          ? route.name.replace(".html", "").replace("/", "")
          : "",
      isActive: false,
      route: toAscii(route.path),
    }))
);
window.pageCount = navItems.length;

const onNavItemClick = (item) => {
  if (item.route) {
    router.push(item.route);
  }
  if (item.isActive) return;
  navItems.forEach((navItem) => {
    if (navItem.name === item.name) {
      navItem.isActive = !navItem.isActive;
    } else {
      navItem.isActive = false;
    }
  });
};

onMounted(() => {
  navItems.forEach((navItem) => {
    if (navItem.route === decodeURIComponent(window.location.pathname)) {
      navItem.isActive = true;
    }
  });
});

const mobileMenuOpen = ref(false);

// Navigation data for the Headless UI disclosure component
const navigation = [
  { name: "Home", href: "/", current: route.path === "/" },
  { name: "Games", href: "/games", current: route.path === "/games" },
  {
    name: "Promotions",
    href: "/promotions",
    current: route.path === "/promotions",
  },
  { name: "About", href: "/about", current: route.path === "/about" },
  { name: "Contact", href: "/contact", current: route.path === "/contact" },
];
</script>

<template>
  <Disclosure as="nav" class="bg-gray-800" v-slot="{ open }">
    <div class="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
      <div class="relative flex h-16 items-center justify-between">
        <!-- Logo -->
        <a
          href="/"
          class="flex items-center text-primary font-bold text-lg sm:text-xl lg:text-2xl transition-all duration-300 h-full"
        >
          <img
            src="/logo/J1.com.png"
            alt="J1Game Portal"
            class="w-full h-full"
          />
        </a>

        <div
          class="absolute inset-y-0 left-[100px] flex items-center sm:hidden"
        >
          <!-- Mobile menu button -->
          <DisclosureButton
            class="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:ring-2 focus:ring-white focus:outline-hidden focus:ring-inset"
          >
            <span class="absolute -inset-0.5" />
            <span class="sr-only">Open main menu</span>
            <Menu v-if="!open" class="block size-6" aria-hidden="true" />
            <X v-else class="block size-6" aria-hidden="true" />
          </DisclosureButton>
        </div>
        <div
          class="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start"
        >
          <div class="hidden sm:ml-6 sm:block">
            <div class="flex space-x-4">
              <!-- <a
                v-for="item in navItems"
                :key="item.route"
                :href="item.route"
                :class="[
                  item.current
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                  'rounded-md px-3 py-2 text-sm font-medium',
                ]"
                :aria-current="item.current ? 'page' : undefined"
                >{{ item.label }}</a
              > -->
              <a
                v-for="item in navItems"
                :key="item.route"
                :href="item.route"
                :class="[
                  'rounded-md px-3 py-2 text-sm font-medium hover:bg-gray-700 hover:text-white',
                  item.isActive ? 'text-primary' : 'text-gray-300',
                ]"
                >{{ item.name }}</a
              >
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <DisclosurePanel class="sm:hidden">
      <div class="space-y-1 px-2 pt-2 pb-3">
        <DisclosureButton
          v-for="item in navItems"
          :key="item.route"
          as="a"
          :href="item.route"
          :class="[
            'block rounded-md px-3 py-2 text-base font-medium hover:bg-gray-700 hover:text-white',
            item.isActive ? 'text-primary' : 'text-gray-300',
          ]"
          :aria-current="item.isActive ? 'page' : undefined"
          >{{ item.name }}</DisclosureButton
        >
      </div>
    </DisclosurePanel>
  </Disclosure>

  <header
    v-if="false"
    class="fixed w-full bg-black mx-auto z-40 px-[10px] sm:px-[15vw] flex justify-between items-center py-2 shadow-md"
  >
    <!-- Left: Logo -->
    <a
      href="/"
      class="flex items-center text-primary font-bold text-lg sm:text-xl lg:text-2xl transition-all duration-300 w-[100px] h-[100px]"
    >
      <img src="/logo/J1.com.png" alt="J1Game Portal" class="w-full h-full" />
    </a>
    <!-- Center: Navigation (desktop) -->
    <nav class="hidden sm:flex gap-4 items-center mx-4">
      <button
        v-for="item in navItems"
        :key="item.name"
        type="button"
        class="flex flex-row items-center gap-1 px-3 py-1 rounded-md text-sm font-medium focus:outline-none transition-colors duration-200"
        :class="item.isActive ? 'text-primary' : 'text-white'"
        @click="onNavItemClick(item)"
      >
        <span class="capitalize">{{ item.name }}</span>
      </button>
    </nav>
    <!-- Hamburger for mobile -->
    <div class="sm:hidden flex items-center">
      <button
        type="button"
        aria-controls="mobile-menu"
        :aria-expanded="mobileMenuOpen"
        class="inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-gray-700 focus:ring-2 focus:ring-white focus:outline-none"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <span class="sr-only">Abrir menu principal</span>
        <!-- Hamburger icon -->
        <svg
          v-if="!mobileMenuOpen"
          class="block w-6 h-6"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
        <!-- X icon -->
        <svg
          v-else
          class="block w-6 h-6"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 18 18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
    <!-- Right: Auth Buttons (desktop) -->
    <div class="hidden sm:flex gap-2 items-center">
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
    <!-- Mobile Menu Dropdown -->
    <transition name="fade">
      <div
        v-if="mobileMenuOpen"
        id="mobile-menu"
        class="fixed top-0 left-0 w-full h-full bg-black bg-opacity-95 z-50 flex flex-col sm:hidden"
      >
        <div
          class="flex flex-col justify-center items-center h-full w-full gap-8"
        >
          <nav class="flex flex-col gap-6 items-center w-full">
            <button
              v-for="item in navItems"
              :key="item.name"
              type="button"
              class="flex flex-row items-center gap-1 px-6 py-3 rounded-md text-lg font-medium focus:outline-none text-white w-full text-center"
              :class="item.isActive ? 'text-primary' : 'text-white'"
              @click="
                onNavItemClick(item);
                mobileMenuOpen = false;
              "
            >
              <span class="capitalize">{{ item.name }}</span>
            </button>
          </nav>
          <div class="flex flex-col gap-4 w-full items-center">
            <Button
              variant="default"
              class="text-base font-medium bg-secondary w-40 mx-auto"
              @click="
                navigate;
                mobileMenuOpen = false;
              "
            >
              Login
            </Button>
            <Button
              variant="default"
              class="text-base font-medium w-40 mx-auto"
              @click="
                navigate;
                mobileMenuOpen = false;
              "
            >
              Registrar
            </Button>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.shadow-light {
  box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.085);
}
.shadow-dark {
  box-shadow: inset 0 0 5px rgba(255, 255, 255, 0.141);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
