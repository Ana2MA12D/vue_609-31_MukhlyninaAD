import { createRouter, createWebHistory } from 'vue-router'

import CatalogView from '../views/CatalogView.vue'
import CartView from '../views/CartView.vue'
import FavoritesView from '../views/FavoritesView.vue'
import OrdersView from '../views/OrdersView.vue'
import {useAuthStore} from "@/stores/auth.js";

const routes = [
  {
    path: '/',
    name: 'catalog',
    component: CatalogView
  },
  {
    path: '/cart',
    name: 'cart',
    component: CartView
  },
  {
    path: '/favorites',
    name: 'favorites',
    component: FavoritesView
  },
  {
    path: '/orders',
    name: 'orders',
    component: OrdersView,
    meta: { requiresAuth: true } //Помечаем маршрут как защищённый
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

//Глобальный навигационный хук срабатывает перед каждым переходом
router.beforeEach((to) => {
  //Инициализируем стор сторого внутри функции, когда пиния уже подключена
  const authStore = useAuthStore()

  //Если маршрут требует авторизации, а пользователь не вошел - отправляем на главную
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'catalog' }
  }
})
export default router
