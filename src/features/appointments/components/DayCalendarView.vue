<script setup lang="ts">
import { computed } from 'vue'
import AppointmentCard from './AppointmentCard.vue'
import {
  createDate,
  createTimeSlots,
  timeToMinutes,
  toDateKey,
  type TimeWindow,
} from '../calendar'
import type { Appointment, ReschedulePayload } from '../types'

interface Props {
  appointments: Appointment[]
  date: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  select: [appointment: Appointment]
  reschedule: [payload: ReschedulePayload]
}>()

const timeSlots = createTimeSlots()
const selectedDate = computed(() => createDate(props.date))
const todayKey = computed(() => toDateKey(new Date()))
const currentWindow = computed<TimeWindow>(() => {
  const now = new Date()
  const start = now.getHours() * 60 + now.getMinutes()
  return { start, end: start + 120 }
})

function sortAppointments(appointments: Appointment[]): Appointment[] {
  return [...appointments].sort((a, b) => a.startTime.localeCompare(b.startTime))
}

function getAppointmentsForSlot(slot: string): Appointment[] {
  return sortAppointments(
    props.appointments.filter(
      (appointment) => appointment.date === props.date && appointment.startTime === slot,
    ),
  )
}

function isCurrentWindowSlot(slot: string): boolean {
  if (props.date !== todayKey.value) return false

  const slotStart = timeToMinutes(slot)
  const slotEnd = slotStart + 30
  return slotEnd > currentWindow.value.start && slotStart < currentWindow.value.end
}

function isCurrentWindowStart(slot: string): boolean {
  if (!isCurrentWindowSlot(slot)) return false

  const slotStart = timeToMinutes(slot)
  const slotEnd = slotStart + 30
  return currentWindow.value.start >= slotStart && currentWindow.value.start < slotEnd
}

function handleDragStart(appointment: Appointment, event: DragEvent): void {
  event.dataTransfer?.setData('text/plain', appointment.id)
  event.dataTransfer?.setData('application/x-appointment-id', appointment.id)
  if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move'
}

function handleDrop(event: DragEvent, startTime: string): void {
  const appointmentId =
    event.dataTransfer?.getData('application/x-appointment-id') ||
    event.dataTransfer?.getData('text/plain')

  if (!appointmentId) return

  emit('reschedule', { appointmentId, date: props.date, startTime })
}
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-border bg-surface">
    <div class="divide-y divide-border">
      <div
        v-for="slot in timeSlots"
        :key="slot"
        :class="[
          'relative flex min-h-14 items-start gap-4 px-4 py-2 transition-colors hover:bg-surface-muted',
          isCurrentWindowSlot(slot) && 'border-l-4 border-feedback-warning bg-amber-50',
        ]"
        @dragover.prevent
        @drop="handleDrop($event, slot)"
      >
        <div
          v-if="isCurrentWindowStart(slot)"
          class="absolute inset-x-4 top-1 rounded-full border-t-2 border-feedback-warning"
        >
          <span class="absolute -top-2 left-0 rounded-full bg-feedback-warning px-2 py-0.5 text-label font-semibold uppercase text-content-inverted">
            Ahora
          </span>
        </div>

        <div class="w-14 shrink-0 pt-1">
          <span
            :class="[
              'text-body-sm',
              isCurrentWindowSlot(slot) ? 'font-semibold text-amber-700' : 'text-content-muted',
            ]"
          >
            {{ slot }}
          </span>
        </div>

        <div class="mt-3 w-px self-stretch bg-border" />

        <div class="flex flex-1 flex-col gap-2 py-1">
          <AppointmentCard
            v-for="apt in getAppointmentsForSlot(slot)"
            :key="apt.id"
            :appointment="apt"
            @drag-start="handleDragStart"
            @select="emit('select', $event)"
          />
        </div>
      </div>
    </div>
  </div>
</template>
