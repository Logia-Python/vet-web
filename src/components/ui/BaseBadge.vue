<script setup lang="ts">
type Variant = 'default' | 'success' | 'warning' | 'error' | 'info'

interface Props {
  variant?: Variant
}

const props = withDefaults(defineProps<Props>(), { variant: 'default' })

const classes: Record<Variant, string> = {
  default: 'bg-surface-subtle text-content-muted',
  success: 'bg-green-50 text-green-700',
  warning: 'bg-amber-50 text-amber-700',
  error: 'bg-red-50 text-feedback-error',
  info: 'bg-blue-50 text-primary-600',
}
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-label font-medium',
      classes[props.variant],
    ]"
  >
    <slot />
  </span>
</template>
