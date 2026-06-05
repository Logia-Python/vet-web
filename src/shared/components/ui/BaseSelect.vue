<script setup lang="ts">
import AppIcon from '@/shared/components/ui/AppIcon.vue'

interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

interface Props {
  modelValue: string
  options: SelectOption[]
  label?: string
  placeholder?: string
  error?: string
  hint?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  disabled: false,
})

defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label v-if="label" class="text-label text-content">{{ label }}</label>

    <div class="relative">
      <select
        :value="modelValue"
        :disabled="disabled"
        :class="[
          'w-full h-10 px-3 pr-9 rounded-md text-body-md text-content bg-surface appearance-none',
          'border transition-colors duration-150',
          'focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          error ? 'border-feedback-error' : 'border-border hover:border-border-strong',
        ]"
        @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
      >
        <option v-if="placeholder" value="" disabled :selected="modelValue === ''">
          {{ placeholder }}
        </option>
        <option
          v-for="opt in options"
          :key="opt.value"
          :value="opt.value"
          :disabled="opt.disabled"
        >
          {{ opt.label }}
        </option>
      </select>

      <div class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-content-muted">
        <AppIcon name="chevron-right" size="sm" class="rotate-90" />
      </div>
    </div>

    <p v-if="error" class="text-body-sm text-feedback-error">{{ error }}</p>
    <p v-else-if="hint" class="text-body-sm text-content-muted">{{ hint }}</p>
  </div>
</template>
