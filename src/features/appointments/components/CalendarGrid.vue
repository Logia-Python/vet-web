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
  <div class="calendar-grid">
    <div class="calendar-grid__body">
      <div v-for="slot in timeSlots" :key="slot" class="calendar-grid__slot">
        <!-- Time label -->
        <div class="calendar-grid__time">
          <span>{{ slot }}</span>
        </div>

        <!-- Slot divider line -->
        <div class="calendar-grid__divider" />

        <!-- Appointments in slot -->
        <div class="calendar-grid__content">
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
