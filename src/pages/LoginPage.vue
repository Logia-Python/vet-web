<script setup lang="ts">
import { ref } from 'vue'

import BaseButton from '@/components/ui/BaseButton.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseInput from '@/components/ui/BaseInput.vue'

const email = ref('')
const password = ref('')

function handleSubmit() {
  // TODO: conectar con useAuthStore().login()
}
</script>

<template>
  <BaseCard padding="lg">
    <form class="flex flex-col gap-5" @submit.prevent="handleSubmit">
      <h1 class="text-heading-lg text-content">Iniciar sesión</h1>

      <BaseInput v-model="email" label="Correo" type="email" placeholder="tu@correo.com" />
      <BaseInput v-model="password" label="Contraseña" type="password" placeholder="••••••••" />

      <BaseButton type="submit" class="w-full">Entrar</BaseButton>
    </form>
  </BaseCard>
</template>
