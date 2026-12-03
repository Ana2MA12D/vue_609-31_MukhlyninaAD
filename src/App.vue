
<script setup>
import { onMounted, ref } from "vue";
import { useAuthStore } from "@/stores/auth";
import { useCartStore } from "@/stores/cart";
import { useFavoritesStore } from "@/stores/favorites";
import LoginModal from "./components/modals/LoginModal.vue";
import RegisterModal from "./components/modals/RegisterModal.vue";

const authStore = useAuthStore();
const cartStore = useCartStore();
const favoritesStore = useFavoritesStore();

const mobileMenuOpen = ref(false);

onMounted(() => {
  authStore.checkAuth();
});
</script>

<template>
  <body class="flex flex-col justify-between min-h-dvh xl:container mx-auto">
    <div class="w-full mx-auto max-w-[1440px] mb-25 px-3 sm:px-5 lg:px-0">
      <nav class="py-3 border-b border-b-slate-200">
        <div class="flex items-center justify-between lg:gap-3">
          <div class="flex items-center gap-3 sm:w-1/2">
            <img src="/logo.svg" alt="" class="w-22 sm:w-auto"/>
            <p class="text-sm">
              Лучшие цены <br/>
              в интернет-магазинах
            </p>
          </div>
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition"
            aria-label="Открыть меню"
            :aria-expanded="mobileMenuOpen">
            <svg
              v-if="!mobileMenuOpen" class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
            <svg v-else class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
          <ul
            :class="mobileMenuOpen ? 'flex' : 'hidden lg:flex'"
            class="w-full lg:w-auto flex-col lg:flex-row items-stretch lg:items-center gap-3
            lg:gap-10 absolute left-0 top-[65px] z-50 bg-white p-4
            shadow-md lg:static lg:p-0 lg:shadow-none">
            <li>
              <RouterLink
                :to="{ name: 'catalog' }"
                @click="mobileMenuOpen = false"
                class="flex gap-3 items-center">
                <span class="p-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 transition"><img src="/catalog-icon.svg" alt=""/></span>
                Каталог
              </RouterLink>
            </li>
            <li>
              <RouterLink
                :to="{ name: 'cart' }"
                @click="mobileMenuOpen = false"
                class="flex gap-3 items-center">
                <span class="p-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 transition"><img src="/cart-icon.svg" alt=""/></span>
                Корзина ({{ cartStore.totalItems }})
              </RouterLink>
            </li>
            <li>
              <RouterLink
                :to="{ name: 'favorites' }"
                @click="mobileMenuOpen = false"
                class="flex gap-3 items-center">
                <span class="p-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 transition"><img src="/like-outline.svg" alt=""/></span>
                Избранное ({{ favoritesStore.items.length }})
              </RouterLink>
            </li>
            <li v-if="authStore.isAuthenticated">
              <RouterLink
                :to="{ name: 'orders' }"
                @click="mobileMenuOpen = false"
                class="flex gap-3 items-center">
                <span class="p-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 transition"><img src="/orders-icon.svg" alt=""/></span>
                Заказы
              </RouterLink>
            </li>
            <li class="flex items-center gap-3">
              <template v-if="authStore.isAuthenticated">
                <span class="text-sm font-medium text-slate-700">{{ authStore.user?.fullName }}</span>
                <button
                  @click="authStore.logout; mobileMenuOpen = false"
                  class="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">
                  Выйти</button>
              </template>
              <template v-else>
                <button
                  @click="authStore.activeModal = 'login'; mobileMenuOpen = false"
                  class="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition cursor-pointer hover:bg-slate-100">
                  Войти</button>
                <button
                  @click="authStore.activeModal = 'register'; mobileMenuOpen = false"
                  class="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white shadow-sm transition cursor-pointer hover:bg-red-400">
                  Регистрация</button>
              </template>
            </li>
          </ul>
        </div>
      </nav>
      <RouterView/>
    </div>
    <LoginModal
      :isOpen="authStore.activeModal === 'login'"
      @close="authStore.activeModal = null"
      @switch-to-register="authStore.activeModal = 'register'"/>
    <RegisterModal
      :isOpen="authStore.activeModal === 'register'"
      @close="authStore.activeModal = null"
      @switch-to-login="authStore.activeModal = 'login'"/>
    <footer class="p-6 bg-slate-100">
      <div class="text-center text-slate-500">
        Copyright © 2023 Behoor, Inc. Все права защищены
      </div>
    </footer>
  </body>
</template>
<style scoped>
</style>
