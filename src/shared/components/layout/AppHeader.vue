<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import AppIcon from '@/shared/components/ui/AppIcon.vue'
import { useAuthStore } from '@/features/auth/store'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const pageTitle = computed(() => (route.meta.title as string | undefined) ?? '')

const userInitials = computed(() => {
  const name = authStore.currentUser?.name ?? ''
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
})

async function handleLogout() {
  authStore.logout()
  await router.push({ name: 'login' })
}
</script>

<template>
  <header class="app-header">
    <!-- Page title -->
    <h1 class="app-header__title">{{ pageTitle }}</h1>

    <div class="app-header__spacer" />

    <!-- Search -->
    <div class="app-header__search md:block">
      <div class="app-header__search-icon">
        <AppIcon name="search" size="sm" />
      </div>
      <input type="text" placeholder="Buscar..." class="app-header__search-input" />
    </div>

    <!-- Notification bell -->
    <button class="app-header__action" aria-label="Notificaciones">
      <AppIcon name="bell" size="md" />
      <span class="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-feedback-error" aria-hidden="true" />
    </button>

    <!-- User avatar + logout -->
    <div class="app-header__user-group">
      <div class="app-header__avatar">
        {{ userInitials }}
      </div>
      <button class="app-header__action" aria-label="Cerrar sesión" @click="handleLogout">
        <AppIcon name="log-out" size="md" />
      </button>
    </div>
  </header>
</template>
