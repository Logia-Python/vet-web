<script setup lang="ts">
type Padding = 'none' | 'sm' | 'md' | 'lg'

interface Props {
  padding?: Padding
  bordered?: boolean
  hoverable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  padding: 'md',
  bordered: true,
  hoverable: false,
})

const paddingClasses: Record<Padding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}
</script>

<template>
  <div
    :class="[
      'rounded-xl bg-surface',
      props.bordered && 'border border-border',
      props.hoverable && 'cursor-pointer transition-shadow duration-200 hover:shadow-md',
      paddingClasses[props.padding],
    ]"
  >
    <slot />
  </div>
</template>
