<script setup>
import { useFavoritesStore } from "@/stores/favorites";
import { useCartStore } from "@/stores/cart";

const favoritesStore = useFavoritesStore();
const cartStore = useCartStore();

defineProps({
  product: Object,
});
</script>

<template>
  <div
    class="p-3 sm:p-4 lg:p-5 bg-slate-100 rounded-4xl flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-5 lg:gap-10 min-w-0">
    <div class="flex gap-3 sm:gap-4 flex-1 min-w-0">
      <div class="w-20 h-20 sm:w-24 sm:h-24 lg:w-30 lg:h-30 shrink-0 overflow-hidden">
        <img
          :src="product.imageUrl"
          alt=""
          class="w-full h-full object-cover"/>
      </div>
      <div class="pt-1 sm:pt-2 min-w-0">
        <h3 class="text-base sm:text-lg lg:text-xl font-semibold mb-3 break-words">
          {{ product.title }}
        </h3>
        <div class="flex gap-2 sm:gap-3 items-center">
          <button
            @click="favoritesStore.toggleFavorite(product)"
            class="rounded-4xl shadow p-2 sm:p-3 cursor-pointer hover:scale-110 transition"
            :class="[
              favoritesStore.isFavorite(product.id)
                ? 'bg-red-500'
                : 'bg-white',]">
            <svg
              width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M9.99999 18.0417C9.74166 18.0417 9.49166 18.0083 9.28332 17.9333C6.09999 16.8417 1.04166 12.9667 1.04166 7.5C1.04166 4.9 3.07499 2.91667 5.59166 2.91667C7.00832 2.91667 8.34166 3.6 9.16666 4.68333C9.99999 3.6 11.3333 2.91667 12.75 2.91667C15.2667 2.91667 17.3 4.90833 17.3 7.5C17.3 12.975 12.2417 16.8417 9.04999 17.9333C8.83332 18.0083 8.58332 18.0417 9.99999 18.0417Z"
                :fill="
                  favoritesStore.isFavorite(product.id)
                    ? '#fff'
                    : '#263141'"/>
            </svg>
          </button>
          <button
            @click="cartStore.removeFromCart(product.id)"
            class="rounded-4xl bg-white shadow p-2 sm:p-3 cursor-pointer hover:scale-110 transition">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <path
                d="M18 5.31667C15.225 5.04167 12.4333 4.9 9.65 4.9C8.4 4.9 7.15 4.95833 5.9 5.075L2 5.31667M7.08333 4.475L7.76667 3.46667C7.88333 3.30833 8 3.15 8 2.93333V2.6C8 2.3 7.76667 2 7.4 2H4.6C4.23333 2 4 2.3 4 2.6V2.93333C4 3.15 4.11667 3.30833 4.23333 3.46667L4.91667 4.475M7.08333 17H5.9C4.6 17 3.6 16 3.6 14.7V6.5M12.5 17H13.6833C14.9833 17 15.9833 16 15.9833 14.7V6.5M11.6667 10.5V14.5M7.5 10.5V14.5"
                stroke="#263141"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
    <div class="flex items-center justify-between sm:justify-end gap-3 sm:gap-5 lg:gap-10">
      <div class="pt-0 sm:pt-2">
        <b class="text-lg sm:text-xl">
          {{ product.price.toLocaleString("ru-RU") }} ₽
        </b>
      </div>
      <div class="rounded-4xl bg-white p-1 flex items-center shrink-0">
        <button
          class="cursor-pointer w-10 h-10 font-bold flex items-center justify-center rounded-4xl p-3 hover:bg-slate-200 transition"
          @click="cartStore.updateQuantity(product.id, -1)">-</button>
        <span class="w-12 text-center">{{ product.quantity }}</span>
        <button
          class="cursor-pointer w-10 h-10 font-bold flex items-center justify-center rounded-4xl p-3 hover:bg-slate-200 transition"
          @click="cartStore.updateQuantity(product.id, 1)">+</button>
      </div>
    </div>
  </div>
</template>
