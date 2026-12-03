<script setup>
import { useFavoritesStore } from "@/stores/favorites";
import VProduct from "@/components/cards/VProduct.vue";

const favoritesStore = useFavoritesStore();
</script>

<template>
    <main class="pt-6 sm:pt-8 lg:pt-10">
        <h1 class="text-3xl sm:text-[40px] font-bold mb-5">Избранное</h1>
        <div
            v-if="favoritesStore.items.length === 0"
            class="flex flex-col gap-5">
            <p>В избранном пока ничего нет 🤍</p>
            <RouterLink
                class="underline"
                to="/">
                Перейти в каталог
            </RouterLink>
        </div>
        <div
            v-else
            class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
            <v-product
                v-for="item in favoritesStore.items"
                :key="item.id"
                :product="item">
            </v-product>
        </div>
    </main>
</template>
