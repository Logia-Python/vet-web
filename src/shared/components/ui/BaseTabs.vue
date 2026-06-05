<script setup lang="ts">
export interface Tab {
  key: string
  label: string
  disabled?: boolean
}

interface Props {
  modelValue: string
  tabs: Tab[]
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [key: string]
}>()
</script>

<template>
  <div>
    <!-- Tab list -->
    <div role="tablist" class="flex gap-1 border-b border-border">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        role="tab"
        :aria-selected="modelValue === tab.key"
        :disabled="tab.disabled"
        :class="[
          '-mb-px rounded-t-md px-4 py-2.5 text-body-md font-medium transition-colors duration-150',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600',
          'disabled:pointer-events-none disabled:opacity-40',
          modelValue === tab.key
            ? 'border-b-2 border-primary-900 text-primary-900'
            : 'text-content-muted hover:text-content',
        ]"
        @click="emit('update:modelValue', tab.key)"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Tab panels -->
    <div role="tabpanel" class="pt-4">
      <slot :active="modelValue" />
    </div>
  </div>
</template>
