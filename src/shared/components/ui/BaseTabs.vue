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
  <div class="ui-tabs">
    <!-- Tab list -->
    <div role="tablist" class="ui-tabs__list">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        role="tab"
        :aria-selected="modelValue === tab.key"
        :disabled="tab.disabled"
        :class="[
          'ui-tabs__button',
          modelValue === tab.key ? 'ui-tabs__button--active' : '',
        ]"
        @click="emit('update:modelValue', tab.key)"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Tab panels -->
    <div role="tabpanel" class="ui-tabs__panel">
      <slot :active="modelValue" />
    </div>
  </div>
</template>
