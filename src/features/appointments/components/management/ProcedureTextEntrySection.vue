<script setup lang="ts">
import AppIcon from '@/shared/components/ui/AppIcon.vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import { createTextEntry } from '../../procedureManagement'
import type { TextProcedureEntry } from '../../types'

interface Props {
  title: string
  removeLabel: string
}

defineProps<Props>()

const entries = defineModel<TextProcedureEntry[]>({ required: true })

function addEntry(): void {
  entries.value.push(createTextEntry())
}

function removeEntry(entryId: string): void {
  entries.value = entries.value.filter((entry) => entry.id !== entryId)
}
</script>

<template>
  <section class="flex flex-col gap-3">
    <div class="flex items-center justify-between gap-3">
      <h3 class="text-heading-sm text-content">{{ title }}</h3>
      <BaseButton size="sm" variant="secondary" @click="addEntry">
        <AppIcon name="plus" size="sm" />
        Agregar
      </BaseButton>
    </div>

    <div v-for="entry in entries" :key="entry.id" class="flex gap-2">
      <textarea
        v-model="entry.value"
        rows="2"
        class="w-full rounded-md border border-border bg-surface px-3 py-2 text-body-md text-content focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-600"
      />
      <BaseButton
        size="sm"
        variant="ghost"
        :aria-label="removeLabel"
        @click="removeEntry(entry.id)"
      >
        <AppIcon name="trash-2" size="sm" />
      </BaseButton>
    </div>
  </section>
</template>
