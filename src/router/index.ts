import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/features/auth/store'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('@/shared/layouts/DefaultLayout.vue'),
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('@/features/dashboard/HomePage.vue'),
          meta: { requiresAuth: true, title: 'Panel' },
        },
        {
          path: 'appointments',
          name: 'appointments',
          component: () => import('@/features/appointments/AppointmentsPage.vue'),
          meta: { requiresAuth: true, title: 'Citas' },
        },
        {
          path: 'pets',
          name: 'pets',
          component: () => import('@/features/pets/PetsPage.vue'),
          meta: { requiresAuth: true, title: 'Pacientes' },
        },
        {
          path: 'inventory',
          name: 'inventory',
          component: () => import('@/features/inventory/InventoryPage.vue'),
          meta: { requiresAuth: true, title: 'Inventario' },
        },
      ],
    },
    {
      path: '/login',
      component: () => import('@/features/auth/AuthLayout.vue'),
      children: [
        {
          path: '',
          name: 'login',
          component: () => import('@/features/auth/LoginPage.vue'),
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/shared/NotFoundPage.vue'),
    },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'login' }
  }

  if (to.name === 'login' && auth.isAuthenticated) {
    return { name: 'home' }
  }

  return true
})
