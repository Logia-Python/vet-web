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
  <aside class="app-sidebar">
    <!-- Brand -->
    <div class="app-sidebar__brand">
      <div class="app-sidebar__brand-mark">🐾</div>
      <span class="app-sidebar__brand-name">Pettie's</span>
    </div>

    <!-- Navigation -->
    <nav class="app-sidebar__nav">
      <RouterLink
        v-for="item in navItems"
        :key="item.name"
        :to="{ name: item.name }"
        :class="[
          'app-sidebar__link',
          route.name === item.name ? 'app-sidebar__link--active' : '',
        ]"
      >
        <AppIcon :name="item.icon" size="md" />
        {{ item.label }}
      </RouterLink>
    </nav>

    <!-- Footer -->
    <div class="app-sidebar__footer">
      <p class="app-sidebar__footer-text">Sistema v1.0</p>
    </div>
  </aside>
</template>
