<script setup lang="ts">
import AppIcon from '@/shared/components/ui/AppIcon.vue'

type Size = 'sm' | 'md' | 'lg' | 'xl'

interface Props {
  modelValue: boolean
  title?: string
  size?: Size
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const sizeClasses: Record<Size, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
}

function close() {
  emit('update:modelValue', false)
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="props.modelValue" class="modal-shell" @click.self="close">
        <!-- Backdrop -->
        <div class="modal-backdrop" />

        <!-- Panel -->
        <div
          role="dialog"
          aria-modal="true"
          :aria-labelledby="props.title ? 'modal-title' : undefined"
          :class="['modal-panel', sizeClasses[props.size]]"
        >
          <!-- Header -->
          <div v-if="props.title || $slots.header" class="modal-panel__header">
            <slot name="header">
              <h2 id="modal-title" class="modal-panel__title">{{ props.title }}</h2>
            </slot>
            <button class="modal-panel__close" aria-label="Cerrar modal" @click="close">
              <AppIcon name="x" size="md" />
            </button>
          </div>

          <!-- Body -->
          <div class="modal-panel__body">
            <slot />
          </div>

          <!-- Footer -->
          <div v-if="$slots.footer" class="modal-panel__footer">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
