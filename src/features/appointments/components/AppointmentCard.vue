<script setup lang="ts">
import BaseBadge from '@/shared/components/ui/BaseBadge.vue'
import type { Appointment } from '../types'

interface Props {
  appointment: Appointment
}

defineProps<Props>()

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info'

const typeLabel: Record<Appointment['type'], string> = {
  consulta:  'Consulta',
  vacuna:    'Vacuna',
  cirugia:   'Cirugía',
  control:   'Control',
  emergencia: 'Emergencia',
}

const statusVariant: Record<Appointment['status'], BadgeVariant> = {
  'scheduled':   'info',
  'in-progress': 'warning',
  'completed':   'success',
  'cancelled':   'error',
}

const statusLabel: Record<Appointment['status'], string> = {
  'scheduled':   'Programada',
  'in-progress': 'En curso',
  'completed':   'Completada',
  'cancelled':   'Cancelada',
}
</script>

<template>
  <div
    class="flex flex-col gap-1 rounded-lg border-l-4 border-primary-600 bg-primary-50 px-3 py-2 shadow-sm"
  >
    <div class="flex items-center justify-between gap-2">
      <p class="text-body-sm font-semibold text-content">{{ appointment.petName }}</p>
      <BaseBadge :variant="statusVariant[appointment.status]" class="shrink-0">
        {{ statusLabel[appointment.status] }}
      </BaseBadge>
    </div>
    <p class="text-body-sm text-content-muted">{{ typeLabel[appointment.type] }}</p>
    <p class="text-body-sm text-content-muted">{{ appointment.vetName }}</p>
  </div>
</template>
