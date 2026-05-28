import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import type { User } from '@/types/user'

export const useAuthStore = defineStore('auth', () => {
  // State
  const currentUser = ref<User | null>(null)
  const isLoading = ref(false)

  // Getters
  const isAuthenticated = computed(() => currentUser.value !== null)
  const isAdmin = computed(() => currentUser.value?.role === 'admin')

  // Actions
  async function login(_email: string, _password: string): Promise<void> {
    isLoading.value = true
    try {
      // TODO: llamada a la API de autenticación
    } finally {
      isLoading.value = false
    }
  }

  function logout(): void {
    currentUser.value = null
  }

  return { currentUser, isLoading, isAuthenticated, isAdmin, login, logout }
})
