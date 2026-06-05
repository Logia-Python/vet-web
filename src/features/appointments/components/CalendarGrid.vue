<script setup lang="ts">
import { computed } from 'vue'
import AppointmentCard from './AppointmentCard.vue'
import type { Appointment } from '../types'

interface Props {
  appointments: Appointment[]
  date: string
}

const props = defineProps<Props>()

const timeSlots = computed(() => {
  const slots: string[] = []
  for (let hour = 8; hour < 19; hour++) {
    slots.push(`${String(hour).padStart(2, '0')}:00`)
    slots.push(`${String(hour).padStart(2, '0')}:30`)
  }
  return slots
})

function getAppointmentsForSlot(slot: string): Appointment[] {
  return props.appointments.filter((a) => a.startTime === slot)
}
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-border bg-surface">
    <div class="divide-y divide-border">
      <div
        v-for="slot in timeSlots"
        :key="slot"
        class="flex min-h-14 items-start gap-4 px-4 py-2"
      >
        <!-- Time label -->
        <div class="w-14 shrink-0 pt-1">
          <span class="text-body-sm text-content-muted">{{ slot }}</span>
        </div>

        <!-- Slot divider line -->
        <div class="mt-3 w-px self-stretch bg-border" />

        <!-- Appointments in slot -->
        <div class="flex flex-1 flex-col gap-2 py-1">
          <AppointmentCard
            v-for="apt in getAppointmentsForSlot(slot)"
            :key="apt.id"
            :appointment="apt"
          />
        </div>
      </div>
    </div>
  </div>
</template>
