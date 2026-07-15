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
  <header
    class="fixed left-64 right-0 top-0 z-10 flex h-16 items-center gap-4 border-b border-border bg-surface px-6"
  >
    <!-- Page title -->
    <h1 class="text-heading-sm font-semibold text-content">{{ pageTitle }}</h1>

    <div id="page-header-actions" class="flex items-center gap-3" />

    <div class="flex-1" />

    <!-- Search -->
    <div class="relative hidden w-64 md:block">
      <div class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-content-muted">
        <AppIcon name="search" size="sm" />
      </div>
      <input
        type="text"
        placeholder="Buscar..."
        class="h-9 w-full rounded-md border border-border bg-zinc-50 pl-9 pr-3 text-body-md text-content placeholder:text-content-muted focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-600"
      />
    </div>

    <!-- Notification bell -->
    <button
      class="relative rounded-md p-2 text-content-muted transition-colors hover:bg-zinc-100 hover:text-content"
      aria-label="Notificaciones"
    >
      <AppIcon name="bell" size="md" />
      <span
        class="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-feedback-error"
        aria-hidden="true"
      />
    </button>

    <!-- User avatar + logout -->
    <div class="flex items-center gap-2">
      <div
        class="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-heading-sm font-semibold text-primary-700"
      >
        {{ userInitials }}
      </div>
      <button
        class="rounded-md p-2 text-content-muted transition-colors hover:bg-zinc-100 hover:text-content"
        aria-label="Cerrar sesión"
        @click="handleLogout"
      >
        <AppIcon name="log-out" size="md" />
      </button>
    </div>
  </header>
</template>
