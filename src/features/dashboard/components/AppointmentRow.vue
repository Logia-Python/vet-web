<script setup lang="ts">
import BaseBadge from '@/shared/components/ui/BaseBadge.vue'

interface AppointmentPreview {
  id: string
  petName: string
  ownerName: string
  species: string
  startTime: string
  endTime: string
  type: string
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled'
}

interface Props {
  appointment: AppointmentPreview
}

defineProps<Props>()

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info'

const statusVariant: Record<AppointmentPreview['status'], BadgeVariant> = {
  'scheduled': 'info',
  'in-progress': 'warning',
  'completed': 'success',
  'cancelled': 'error',
}

const statusLabel: Record<AppointmentPreview['status'], string> = {
  'scheduled': 'Programada',
  'in-progress': 'En curso',
  'completed': 'Completada',
  'cancelled': 'Cancelada',
}

const speciesEmoji: Record<string, string> = {
  perro: '🐕',
  gato: '🐈',
  conejo: '🐇',
  ave: '🦜',
  otro: '🐾',
}
</script>

<template>
  <div class="appointment-row">
    <!-- Species emoji -->
    <div class="appointment-row__avatar">
      {{ speciesEmoji[appointment.species] ?? '🐾' }}
    </div>

    <!-- Info -->
    <div class="appointment-row__meta">
      <p class="appointment-row__title">{{ appointment.petName }}</p>
      <p class="appointment-row__subtitle">{{ appointment.ownerName }} · {{ appointment.type }}</p>
    </div>

    <!-- Time -->
    <div class="appointment-row__time">
      <p>{{ appointment.startTime }} – {{ appointment.endTime }}</p>
      <BaseBadge :variant="statusVariant[appointment.status]">
        {{ statusLabel[appointment.status] }}
      </BaseBadge>
    </div>
  </div>
</template>
