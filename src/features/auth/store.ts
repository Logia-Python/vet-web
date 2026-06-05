import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import type { User } from './types'

export const useAuthStore = defineStore('auth', () => {
  // State
  const currentUser = ref<User | null>(null)
  const isLoading = ref(false)

  // Getters
  const isAuthenticated = computed(() => currentUser.value !== null)
  const isAdmin = computed(() => currentUser.value?.role === 'admin')

  // Actions
  async function login(email: string, _password: string): Promise<void> {
    isLoading.value = true
    await new Promise<void>((resolve) => setTimeout(resolve, 600))
    currentUser.value = {
      id: 'usr-001',
      name: 'Dr. Martínez',
      email,
      role: 'vet',
      createdAt: '2024-01-15T00:00:00.000Z',
    }
    isLoading.value = false
  }

  function logout(): void {
    currentUser.value = null
  }

  return { currentUser, isLoading, isAuthenticated, isAdmin, login, logout }
})
