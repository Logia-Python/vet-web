<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppSidebar from '@/shared/components/layout/AppSidebar.vue'
import AppHeader from '@/shared/components/layout/AppHeader.vue'
</script>

<template>
  <div class="flex min-h-screen bg-bg-secondary">
    <AppSidebar />

    <div class="flex flex-1 flex-col pl-64">
      <AppHeader />

      <main class="flex-1 px-8 py-6 pt-22">
        <RouterView />
      </main>
    </div>
  </div>
</template>
