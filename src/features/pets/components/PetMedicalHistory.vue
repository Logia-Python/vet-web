<script setup lang="ts">
import { computed, ref } from 'vue'
import RecordDetailSections from '@/shared/components/RecordDetailSections.vue'
import AppIcon from '@/shared/components/ui/AppIcon.vue'
import BaseCard from '@/shared/components/ui/BaseCard.vue'
import type { MedicalRecord } from '../types'

interface Props {
  records: MedicalRecord[]
}

const props = defineProps<Props>()

const selectedRecordId = ref<string | null>(null)

const orderedRecords = computed(() =>
  [...props.records].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
)

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('es-CO', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function isSelected(recordId: string): boolean {
  return selectedRecordId.value === recordId
}

function toggleRecord(recordId: string): void {
  selectedRecordId.value = isSelected(recordId) ? null : recordId
}
</script>

<template>
  <div class="flex flex-col gap-3">
    <div
      v-if="orderedRecords.length === 0"
      class="py-8 text-center text-body-md text-content-muted"
    >
      Sin registros clínicos
    </div>

    <BaseCard v-for="record in orderedRecords" :key="record.id" padding="sm">
      <div class="flex flex-col gap-3">
        <button
          type="button"
          class="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
          :aria-expanded="isSelected(record.id)"
          :aria-label="`Ver detalle de historia: ${record.diagnosis}`"
          @click="toggleRecord(record.id)"
        >
          <span class="min-w-0">
            <span class="block text-body-md font-semibold text-content">{{
              record.diagnosis
            }}</span>
            <span class="mt-1 block text-body-sm text-content-muted">{{ record.vetName }}</span>
            <span class="mt-2 block text-body-sm text-content">
              <span class="font-medium">Tratamiento: </span>{{ record.treatment }}
            </span>
          </span>

          <span class="flex shrink-0 items-center gap-2 text-body-sm text-content-muted">
            {{ formatDate(record.date) }}
            <AppIcon
              name="chevron-right"
              size="sm"
              :class="['transition-transform', isSelected(record.id) && 'rotate-90']"
            />
          </span>
        </button>

        <div v-if="isSelected(record.id)" class="border-t border-border pt-3">
          <RecordDetailSections v-if="record.details?.length" :sections="record.details" />

          <dl v-else class="grid gap-3 sm:grid-cols-2">
            <div>
              <dt class="text-label text-content-muted">Fecha</dt>
              <dd class="text-body-sm text-content">{{ formatDate(record.date) }}</dd>
            </div>
            <div>
              <dt class="text-label text-content-muted">Veterinario</dt>
              <dd class="text-body-sm text-content">{{ record.vetName }}</dd>
            </div>
            <div>
              <dt class="text-label text-content-muted">Diagnóstico</dt>
              <dd class="text-body-sm text-content">{{ record.diagnosis }}</dd>
            </div>
            <div>
              <dt class="text-label text-content-muted">Tratamiento</dt>
              <dd class="text-body-sm text-content">{{ record.treatment }}</dd>
            </div>
            <div class="sm:col-span-2">
              <dt class="text-label text-content-muted">Notas</dt>
              <dd class="text-body-sm text-content">{{ record.notes || 'Sin notas' }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </BaseCard>
  </div>
</template>
