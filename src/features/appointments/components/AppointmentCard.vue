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
  <div class="appointment-card">
    <div class="appointment-card__header">
      <p class="appointment-card__title">{{ appointment.petName }}</p>
      <BaseBadge :variant="statusVariant[appointment.status]" class="appointment-card__badge">
        {{ statusLabel[appointment.status] }}
      </BaseBadge>
    </div>
    <p class="appointment-card__meta">{{ typeLabel[appointment.type] }}</p>
    <p class="appointment-card__meta">{{ appointment.vetName }}</p>
  </div>
</template>
