<script setup lang="ts">
type Variant = 'default' | 'success' | 'warning' | 'error' | 'info'

interface Props {
  variant?: Variant
}

const props = withDefaults(defineProps<Props>(), { variant: 'default' })

const classes: Record<Variant, string> = {
  default: 'ui-badge ui-badge--default',
  success: 'ui-badge ui-badge--success',
  warning: 'ui-badge ui-badge--warning',
  error: 'ui-badge ui-badge--error',
  info: 'ui-badge ui-badge--info',
}
</script>

<template>
  <span
    :class="[
      classes[props.variant],
    ]"
  >
    <slot />
  </span>
</template>
