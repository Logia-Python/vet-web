<script setup lang="ts">
import BaseBadge from '@/shared/components/ui/BaseBadge.vue'
import type { Medication } from '../types'

interface Props {
  medications: Medication[]
}

defineProps<Props>()
</script>

<template>
  <div class="flex flex-col gap-3">
    <div v-if="medications.length === 0" class="py-8 text-center text-body-md text-content-muted">
      Sin medicamentos registrados
    </div>

    <div
      v-for="med in medications"
      :key="med.id"
      class="flex items-start justify-between gap-4 rounded-xl border border-border p-4"
    >
      <div class="flex flex-col gap-1">
        <div class="flex items-center gap-2">
          <p class="text-body-md font-semibold text-content">{{ med.name }}</p>
          <BaseBadge :variant="med.active ? 'success' : 'default'">
            {{ med.active ? 'Activo' : 'Finalizado' }}
          </BaseBadge>
        </div>
        <p class="text-body-sm text-content-muted">{{ med.dose }} — {{ med.frequency }}</p>
        <p class="text-body-sm text-content-muted">
          Desde {{ new Date(med.startDate).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }) }}
          <template v-if="med.endDate">
            hasta {{ new Date(med.endDate).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }) }}
          </template>
          <template v-else>
            · continuo
          </template>
        </p>
      </div>
    </div>
  </div>
</template>
