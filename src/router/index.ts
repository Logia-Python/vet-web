import { createRouter, createWebHistory } from 'vue-router'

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
          meta: { requiresAuth: true },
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

// Guard global centralizado — la autenticación real se conecta al store de auth.
router.beforeEach((to) => {
  const requiresAuth = to.meta.requiresAuth === true
  const isAuthenticated = false // TODO: reemplazar con useAuthStore().isAuthenticated

  if (requiresAuth && !isAuthenticated) {
    return { name: 'login' }
  }

  return true
})
