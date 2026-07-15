<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppSidebar from '@/shared/components/layout/AppSidebar.vue'
import AppHeader from '@/shared/components/layout/AppHeader.vue'
</script>

<template>
  <div class="app-shell">
    <AppSidebar />

    <div class="app-shell__content">
      <AppHeader />

      <main class="app-shell__main">
        <RouterView />
      </main>
    </div>
  </div>
</template>
