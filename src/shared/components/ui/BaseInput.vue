<script setup lang="ts">
interface Props {
  modelValue: string | number
  label?: string
  placeholder?: string
  error?: string
  hint?: string
  disabled?: boolean
  type?: string
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  disabled: false,
})

defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label v-if="label" class="text-label text-content">{{ label }}</label>

    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="[
        'h-10 w-full rounded-md bg-surface px-3 text-body-md text-content',
        'border transition-colors duration-150',
        'placeholder:text-content-muted',
        'focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500',
        'disabled:cursor-not-allowed disabled:opacity-50',
        error ? 'border-feedback-error' : 'border-border hover:border-border-strong',
      ]"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />

    <p v-if="error" class="text-body-sm text-feedback-error">{{ error }}</p>
    <p v-else-if="hint" class="text-body-sm text-content-muted">{{ hint }}</p>
  </div>
</template>
