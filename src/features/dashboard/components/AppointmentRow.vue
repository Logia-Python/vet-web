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
  <div class="flex items-center gap-4 rounded-xl border border-border bg-surface px-4 py-3">
    <!-- Species emoji -->
    <div class="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-xl">
      {{ speciesEmoji[appointment.species] ?? '🐾' }}
    </div>

    <!-- Info -->
    <div class="flex flex-1 flex-col gap-0.5">
      <p class="text-body-md font-medium text-content">{{ appointment.petName }}</p>
      <p class="text-body-sm text-content-muted">{{ appointment.ownerName }} · {{ appointment.type }}</p>
    </div>

    <!-- Time -->
    <div class="flex flex-col items-end gap-1">
      <p class="text-body-sm font-medium text-content">{{ appointment.startTime }} – {{ appointment.endTime }}</p>
      <BaseBadge :variant="statusVariant[appointment.status]">
        {{ statusLabel[appointment.status] }}
      </BaseBadge>
    </div>
  </div>
</template>
