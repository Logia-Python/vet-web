<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <header class="border-b border-border bg-surface">
      <div class="mx-auto flex h-16 max-w-7xl items-center px-6">
        <span class="text-heading-md text-content">Vet Web</span>
      </div>
    </header>

    <main class="mx-auto w-full max-w-7xl flex-1 px-6 py-8">
      <RouterView />
    </main>
  </div>
</template>
