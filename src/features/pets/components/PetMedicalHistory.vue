<script setup lang="ts">
import BaseCard from '@/shared/components/ui/BaseCard.vue'
import type { MedicalRecord } from '../types'

interface Props {
  records: MedicalRecord[]
}

defineProps<Props>()
</script>

<template>
  <div class="flex flex-col gap-3">
    <div v-if="records.length === 0" class="py-8 text-center text-body-md text-content-muted">
      Sin registros clínicos
    </div>

    <BaseCard
      v-for="record in records"
      :key="record.id"
      padding="sm"
      hoverable
    >
      <div class="flex flex-col gap-2">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="text-body-md font-semibold text-content">{{ record.diagnosis }}</p>
            <p class="text-body-sm text-content-muted">{{ record.vetName }}</p>
          </div>
          <p class="shrink-0 text-body-sm text-content-muted">
            {{ new Date(record.date).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' }) }}
          </p>
        </div>

        <div class="flex flex-col gap-1 rounded-lg bg-zinc-50 p-3">
          <p class="text-body-sm text-content">
            <span class="font-medium">Tratamiento: </span>{{ record.treatment }}
          </p>
          <p v-if="record.notes" class="text-body-sm text-content-muted">{{ record.notes }}</p>
        </div>
      </div>
    </BaseCard>
  </div>
</template>
