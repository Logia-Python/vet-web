<script setup lang="ts">
type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

interface Props {
  variant?: Variant
  size?: Size
  loading?: boolean
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  loading: false,
  disabled: false,
  type: 'button',
})

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-primary-600 text-content-inverted hover:bg-primary-700 focus-visible:ring-primary-500',
  secondary:
    'bg-surface-subtle text-content border border-border hover:bg-surface-muted focus-visible:ring-primary-500',
  ghost: 'text-content hover:bg-surface-subtle focus-visible:ring-primary-500',
  danger: 'bg-feedback-error text-content-inverted hover:opacity-90 focus-visible:ring-feedback-error',
}

const sizeClasses: Record<Size, string> = {
  sm: 'h-8 px-3 text-body-sm gap-1.5',
  md: 'h-10 px-4 text-body-md gap-2',
  lg: 'h-12 px-6 text-body-lg gap-2.5',
}
</script>

<template>
  <button
    :type="props.type"
    :disabled="props.disabled || props.loading"
    :class="[
      'inline-flex items-center justify-center rounded-md font-medium',
      'transition-colors duration-150',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
      'disabled:pointer-events-none disabled:opacity-50',
      variantClasses[props.variant],
      sizeClasses[props.size],
    ]"
  >
    <span v-if="props.loading" class="i-lucide-loader-2 animate-spin" aria-hidden="true" />
    <slot />
  </button>
</template>
