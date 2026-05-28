<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-surface-muted px-4">
    <div class="w-full max-w-md">
      <RouterView />
    </div>
  </div>
</template>
