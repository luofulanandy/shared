<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { useRouter, useRoute } from "vue-router";
import { onMounted, reactive, ref } from "vue";
import { toAscii } from "@/utils/global";
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/vue";
import { Menu, X } from "lucide-vue-next";

interface NavItem {
  name: string;
  isActive: boolean;
  route?: string;
}

const router = useRouter();
const route = useRoute();

function navigate(path) {
  router.push(path);
  navItems.forEach((navItem) => {
    navItem.isActive = false;
  });
}

const routes = router.getRoutes();
const loginRoute = routes.find((route) => route.name === "Login");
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
    .sort((a, b) => {
      // Homepage always first
      if (a.route === "/") return -1;
      if (b.route === "/") return 1;
      return 0;
    })
);
// window.pageCount = navItems.length;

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
  if (window.location.pathname === "/") {
    // console.log(window.location.pathname);
    navItems[0].isActive = true;
    return;
  }
  navItems.forEach((navItem) => {
    if (navItem.route === decodeURIComponent(window.location.pathname)) {
      navItem.isActive = true;
    }
  });
});

const mobileMenuOpen = ref(false);
</script>

<template>
  <Disclosure
    as="nav"
    class="bg-gray-800 fixed top-0 left-0 right-0 z-50"
    v-slot="{ open }"
  >
    <div class="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
      <div class="relative flex h-16 items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center">
          <a
            href="/"
            class="flex items-center text-primary font-bold transition-all duration-300 w-[50px] h-[50px] z-10"
          >
            <img
              src="/logo/5500bet.png"
              alt="Logo 5500bet"
              class="w-full h-full object-contain"
            />
          </a>

          <!-- Mobile/Tablet menu button -->
          <div class="flex items-center lg:hidden ml-4">
            <DisclosureButton
              class="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:ring-2 focus:ring-white focus:outline-hidden focus:ring-inset"
            >
              <span class="sr-only">Open main menu</span>
              <Menu v-if="!open" class="block size-6" aria-hidden="true" />
              <X v-else class="block size-6" aria-hidden="true" />
            </DisclosureButton>
          </div>
        </div>
        <!-- Center Navigation (Desktop)-->
        <div
          class="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start"
        >
          <div class="hidden lg:ml-6 lg:block">
            <div class="flex">
              <template v-for="item in navItems" :key="item.route">
                <button
                  :href="item.route"
                  :class="[
                    'rounded-md px-3 py-2 text-xs hover:bg-gray-700 hover:text-white',
                    item.isActive ? 'text-primary' : 'text-gray-300',
                  ]"
                  @click="onNavItemClick(item)"
                >
                  {{ item.name }}
                </button>
                <!-- 爬蟲用 -->
                <a :href="item.route" style="display: none">{{ item.name }}</a>
              </template>
            </div>
          </div>
        </div>
        <!-- Right: Auth Buttons -->
        <div class="flex gap-2 items-center">
          <Button
            variant="default"
            class="text-xs sm:text-sm font-medium bg-secondary hover:scale-110 transition-all duration-300 shadow-lg"
            @click="navigate(loginRoute.path)"
          >
            {{ loginRoute.name }}
          </Button>
          <Button
            variant="default"
            class="text-xs sm:text-sm font-medium transition-all hover:scale-110 duration-300 shadow-lg"
            @click="navigate"
          >
            Registrar
          </Button>
        </div>
      </div>
    </div>

    <!-- Mobile/Tablet Menu -->
    <DisclosurePanel class="md:block lg:hidden">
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
</template>
