import { ref } from 'vue'

/**
 * Maneja el estado abierto/cerrado de un modal.
 */
export function useModal(initial = false) {
  const isOpen = ref(initial)

  function open(): void {
    isOpen.value = true
  }

  function close(): void {
    isOpen.value = false
  }

  function toggle(): void {
    isOpen.value = !isOpen.value
  }

  return { isOpen, open, close, toggle }
}
