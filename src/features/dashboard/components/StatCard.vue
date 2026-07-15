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
  default: '',
  success: 'stat-card__icon-box--success',
  warning: 'stat-card__icon-box--warning',
  error: 'stat-card__icon-box--error',
}

const valueClasses: Record<StatVariant, string> = {
  default: '',
  success: 'stat-card__value--success',
  warning: 'stat-card__value--warning',
  error: 'stat-card__value--error',
}
</script>

<template>
  <BaseCard padding="md">
    <div class="stat-card">
      <div class="stat-card__header">
        <div class="stat-card__copy">
          <p class="stat-card__label">{{ label }}</p>
          <p :class="['stat-card__value', valueClasses[variant]]">{{ value }}</p>
          <p v-if="trend" class="stat-card__trend">{{ trend }}</p>
        </div>
        <div :class="['stat-card__icon-box', iconBoxClasses[variant]]">
          <AppIcon :name="icon" size="lg" />
        </div>
      </div>
    </div>
  </BaseCard>
</template>
