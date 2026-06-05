<script setup lang="ts">
import { useRoute } from 'vue-router'
import AppIcon from '@/shared/components/ui/AppIcon.vue'

interface NavItem {
  name: string
  label: string
  icon: string
}

const navItems: NavItem[] = [
  { name: 'home', label: 'Inicio', icon: 'home' },
  { name: 'appointments', label: 'Citas', icon: 'calendar' },
  { name: 'pets', label: 'Pacientes', icon: 'paw-print' },
  { name: 'inventory', label: 'Inventario', icon: 'package' },
]

const route = useRoute()
</script>

<template>
  <aside class="fixed left-0 top-0 z-20 flex h-screen w-64 flex-col border-r border-border bg-surface">
    <!-- Brand -->
    <div class="flex h-16 items-center gap-3 border-b border-border px-6">
      <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-900 text-lg">
        🐾
      </div>
      <span class="text-heading-sm font-semibold text-primary-900">Pettie's</span>
    </div>

    <!-- Navigation -->
    <nav class="flex flex-1 flex-col gap-1 p-3">
      <RouterLink
        v-for="item in navItems"
        :key="item.name"
        :to="{ name: item.name }"
        :class="[
          'flex items-center gap-3 rounded-lg px-3 py-2.5 text-body-md font-medium transition-colors duration-150',
          route.name === item.name
            ? 'bg-primary-900 text-content-inverted'
            : 'text-content-muted hover:bg-zinc-100 hover:text-content',
        ]"
      >
        <AppIcon :name="item.icon" size="md" />
        {{ item.label }}
      </RouterLink>
    </nav>

    <!-- Footer -->
    <div class="border-t border-border p-3">
      <p class="px-3 py-2 text-body-sm text-content-muted">Sistema v1.0</p>
    </div>
  </aside>
</template>
