<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseCard from '@/shared/components/ui/BaseCard.vue'
import BaseInput from '@/shared/components/ui/BaseInput.vue'
import { useAuthStore } from '@/features/auth/store'

const email = ref('')
const password = ref('')

const authStore = useAuthStore()
const router = useRouter()

async function handleSubmit() {
  await authStore.login(email.value, password.value)
  await router.push({ name: 'home' })
}
</script>

<template>
  <div class="flex w-full max-w-sm flex-col items-center gap-6">
    <!-- Logo -->
    <div class="flex flex-col items-center gap-3">
      <div
        class="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-700 text-3xl shadow-md"
      >
        🐾
      </div>
      <div class="text-center">
        <h1 class="text-heading-lg text-content">Pettie's</h1>
        <p class="text-body-sm text-content-muted">Clínica Veterinaria</p>
      </div>
    </div>

    <!-- Form card -->
    <BaseCard padding="lg" class="w-full">
      <form class="flex flex-col gap-5" @submit.prevent="handleSubmit">
        <h2 class="text-heading-md text-content">Iniciar sesión</h2>

        <BaseInput
          v-model="email"
          label="Correo electrónico"
          type="email"
          placeholder="tu@correo.com"
        />
        <BaseInput
          v-model="password"
          label="Contraseña"
          type="password"
          placeholder="••••••••"
        />

        <BaseButton type="submit" :loading="authStore.isLoading" class="w-full">
          Entrar
        </BaseButton>
      </form>
    </BaseCard>

    <p class="text-body-sm text-content-muted">
      ¿Nueva clínica?
      <span class="cursor-pointer text-primary-600 hover:underline">Regístrate</span>
    </p>
  </div>
</template>
