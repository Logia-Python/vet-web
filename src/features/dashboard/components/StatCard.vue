<script setup lang="ts">
import BaseCard from '@/shared/components/ui/BaseCard.vue'
import AppIcon from '@/shared/components/ui/AppIcon.vue'

type StatVariant = 'default' | 'success' | 'warning' | 'error'

interface Props {
  label: string
  value: string | number
  icon: string
  trend?: string
  variant?: StatVariant
}

withDefaults(defineProps<Props>(), {
  variant: 'default',
})

const iconBoxClasses: Record<StatVariant, string> = {
  default: 'bg-primary-50 text-primary-700',
  success: 'bg-green-50 text-green-700',
  warning: 'bg-amber-50 text-amber-700',
  error:   'bg-red-50 text-feedback-error',
}

const valueClasses: Record<StatVariant, string> = {
  default: 'text-content',
  success: 'text-green-700',
  warning: 'text-amber-700',
  error:   'text-feedback-error',
}
</script>

<template>
  <BaseCard padding="md">
    <div class="flex items-start justify-between">
      <div class="flex flex-col gap-1">
        <p class="text-body-sm text-content-muted">{{ label }}</p>
        <p :class="['text-display-sm font-bold', valueClasses[variant]]">{{ value }}</p>
        <p v-if="trend" class="text-body-sm text-content-muted">{{ trend }}</p>
      </div>
      <div :class="['rounded-xl p-3', iconBoxClasses[variant]]">
        <AppIcon :name="icon" size="lg" />
      </div>
    </div>
  </BaseCard>
</template>
