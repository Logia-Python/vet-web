<script setup lang="ts">
import AppIcon from '@/shared/components/ui/AppIcon.vue'

type Size = 'sm' | 'md' | 'lg' | 'xl' | '2xl'

interface Props {
  modelValue: boolean
  title?: string
  size?: Size
}

const props = withDefaults(defineProps<Props>(), {
  title: undefined,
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
  '2xl': 'max-w-4xl',
}

function close() {
  emit('update:modelValue', false)
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="props.modelValue"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        @click.self="close"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" />

        <!-- Panel -->
        <div
          role="dialog"
          aria-modal="true"
          :aria-labelledby="props.title ? 'modal-title' : undefined"
          :class="[
            'relative flex max-h-[calc(100dvh-2rem)] w-full flex-col overflow-hidden rounded-2xl bg-surface shadow-xl',
            sizeClasses[props.size],
          ]"
        >
          <!-- Header -->
          <div
            v-if="props.title || $slots.header"
            class="flex shrink-0 items-center justify-between border-b border-border p-4 sm:p-6"
          >
            <slot name="header">
              <h2 id="modal-title" class="text-heading-md text-content">{{ props.title }}</h2>
            </slot>
            <button
              class="text-content-muted transition-colors hover:text-content"
              aria-label="Cerrar modal"
              @click="close"
            >
              <AppIcon name="x" size="md" />
            </button>
          </div>

          <!-- Body -->
          <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6">
            <slot />
          </div>

          <!-- Footer -->
          <div
            v-if="$slots.footer"
            class="flex shrink-0 flex-wrap justify-end gap-3 border-t border-border bg-surface p-4 sm:p-6"
          >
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
