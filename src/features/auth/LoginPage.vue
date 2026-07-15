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
  <div class="auth-page">
    <!-- Logo -->
    <div class="auth-logo">
      <div class="auth-logo__mark">🐾</div>
      <div>
        <h1 class="auth-logo__title">Pettie's</h1>
        <p class="auth-logo__subtitle">Clínica Veterinaria</p>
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
