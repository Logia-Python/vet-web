<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '@/shared/components/ui/AppIcon.vue'
import RecordDetailSections from '@/shared/components/RecordDetailSections.vue'
import type { PatientHistoryRecord } from '../../types'

interface Props {
  records: PatientHistoryRecord[]
  closable?: boolean
  showTitle?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  closable: false,
  showTitle: true,
})

const emit = defineEmits<{
  close: []
}>()

const expandedRecordId = ref<string | null>(null)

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

function isExpanded(recordId: string): boolean {
  return expandedRecordId.value === recordId
}

function toggleRecord(recordId: string): void {
  expandedRecordId.value = isExpanded(recordId) ? null : recordId
}
</script>

<template>
  <aside
    :role="closable ? 'dialog' : undefined"
    :aria-label="closable ? 'Historial del paciente' : undefined"
    class="flex min-h-0 flex-col overflow-hidden rounded-xl border border-border bg-surface-subtle shadow-xl"
  >
    <div class="flex shrink-0 items-start justify-between gap-3 border-b border-border p-4">
      <div class="min-w-0">
        <p v-if="showTitle" class="text-heading-sm text-content">Historial</p>
        <p :class="['text-body-sm text-content-muted', showTitle && 'mt-1']">
          {{ orderedRecords.length }} registros clínicos
        </p>
      </div>

      <button
        v-if="closable"
        type="button"
        class="shrink-0 text-content-muted transition-colors hover:text-content focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
        aria-label="Cerrar historial"
        @click="emit('close')"
      >
        <AppIcon name="x" size="md" />
      </button>
    </div>

    <div class="min-h-0 flex-1 overflow-y-auto p-3">
      <div
        v-if="orderedRecords.length === 0"
        class="py-8 text-center text-body-sm text-content-muted"
      >
        Sin registros clínicos
      </div>

      <div v-else class="flex flex-col gap-2">
        <article
          v-for="record in orderedRecords"
          :key="record.id"
          class="rounded-lg border border-border bg-surface"
        >
          <button
            type="button"
            class="flex w-full items-start justify-between gap-3 p-3 text-left transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
            :aria-expanded="isExpanded(record.id)"
            @click="toggleRecord(record.id)"
          >
            <span class="min-w-0">
              <span class="block truncate text-body-md font-semibold text-content">
                {{ record.diagnosis }}
              </span>
              <span class="mt-1 block text-body-sm text-content-muted">
                {{ formatDate(record.date) }} - {{ record.vetName }}
              </span>
              <span class="mt-1 block truncate text-body-sm text-content-muted">
                {{ record.treatment }}
              </span>
            </span>

            <AppIcon
              name="chevron-right"
              size="sm"
              :class="[
                'mt-1 shrink-0 text-content-muted transition-transform',
                isExpanded(record.id) && 'rotate-90',
              ]"
            />
          </button>

          <div v-if="isExpanded(record.id)" class="border-t border-border p-3">
            <RecordDetailSections v-if="record.details?.length" :sections="record.details" />

            <dl v-else class="grid gap-3">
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
              <div>
                <dt class="text-label text-content-muted">Notas</dt>
                <dd class="text-body-sm text-content">{{ record.notes || 'Sin notas' }}</dd>
              </div>
            </dl>
          </div>
        </article>
      </div>
    </div>
  </aside>
</template>
