import { createRouter, createWebHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('@/layouts/DefaultLayout.vue'),
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('@/pages/HomePage.vue'),
          meta: { requiresAuth: true },
        },
      ],
    },
    {
      path: '/login',
      component: () => import('@/layouts/AuthLayout.vue'),
      children: [
        {
          path: '',
          name: 'login',
          component: () => import('@/pages/LoginPage.vue'),
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/pages/NotFoundPage.vue'),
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
