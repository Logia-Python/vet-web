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
    <label v-if="label" class="ui-input-label">{{ label }}</label>

    <div class="ui-select-wrapper">
      <select
        :value="modelValue"
        :disabled="disabled"
        :class="[
          'ui-select',
          error ? 'ui-select--error' : '',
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

      <div class="ui-select-icon">
        <AppIcon name="chevron-right" size="sm" class="rotate-90" />
      </div>
    </div>

    <p v-if="error" class="ui-input-error">{{ error }}</p>
    <p v-else-if="hint" class="ui-input-hint">{{ hint }}</p>
  </div>
</template>
