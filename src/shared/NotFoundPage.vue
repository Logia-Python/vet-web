<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
    <p class="text-display-lg text-content-muted">404</p>
    <h1 class="text-heading-lg text-content">Página no encontrada</h1>
    <RouterLink :to="{ name: 'home' }" class="text-body-md text-primary-600 hover:text-primary-700">
      Volver al inicio
    </RouterLink>
  </div>
</template>
