<script setup lang="ts">
import { computed } from 'vue'
import AppointmentCard from './AppointmentCard.vue'
import { addDays, createDate, createTimeSlots, startOfWeek, toDateKey } from '../calendar'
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
const weekDays = computed(() => {
  const start = startOfWeek(selectedDate.value)
  return Array.from({ length: 7 }, (_, index) => addDays(start, index))
})
const weekDayLabels = computed(() =>
  weekDays.value.map((day) =>
    day.toLocaleDateString('es-CO', { weekday: 'short', day: 'numeric', month: 'short' }),
  ),
)

function isSelectedDay(date: Date): boolean {
  return toDateKey(date) === props.date
}

function sortAppointments(appointments: Appointment[]): Appointment[] {
  return [...appointments].sort((a, b) => a.startTime.localeCompare(b.startTime))
}

function getAppointmentsForSlot(date: Date, slot: string): Appointment[] {
  return sortAppointments(
    props.appointments.filter(
      (appointment) => appointment.date === toDateKey(date) && appointment.startTime === slot,
    ),
  )
}

function handleDragStart(appointment: Appointment, event: DragEvent): void {
  event.dataTransfer?.setData('text/plain', appointment.id)
  event.dataTransfer?.setData('application/x-appointment-id', appointment.id)
  if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move'
}

function handleDrop(event: DragEvent, date: string, startTime: string): void {
  const appointmentId =
    event.dataTransfer?.getData('application/x-appointment-id') ||
    event.dataTransfer?.getData('text/plain')

  if (!appointmentId) return

  emit('reschedule', { appointmentId, date, startTime })
}
</script>

<template>
  <div class="overflow-x-auto rounded-xl border border-border bg-surface">
    <div class="min-w-full">
      <div class="grid grid-cols-8 border-b border-border bg-surface-muted">
        <div class="border-r border-border px-3 py-3 text-label text-content-muted">Hora</div>
        <div
          v-for="(day, index) in weekDays"
          :key="toDateKey(day)"
          :class="[
            'border-r border-border px-3 py-3 text-center text-label capitalize text-content-muted last:border-r-0',
            isSelectedDay(day) && 'bg-primary-50 text-primary-900',
          ]"
        >
          {{ weekDayLabels[index] }}
        </div>
      </div>

      <div
        v-for="slot in timeSlots"
        :key="slot"
        class="grid min-h-24 grid-cols-8 border-b border-border last:border-b-0"
      >
        <div class="border-r border-border px-3 py-3 text-body-sm text-content-muted">
          {{ slot }}
        </div>

        <div
          v-for="day in weekDays"
          :key="`${toDateKey(day)}-${slot}`"
          :class="[
            'min-h-24 border-r border-border p-2 transition-colors last:border-r-0 hover:bg-surface-muted',
            isSelectedDay(day) && 'bg-primary-50',
          ]"
          @dragover.prevent
          @drop="handleDrop($event, toDateKey(day), slot)"
        >
          <div class="flex flex-col gap-2">
            <AppointmentCard
              v-for="apt in getAppointmentsForSlot(day, slot)"
              :key="apt.id"
              :appointment="apt"
              compact
              @drag-start="handleDragStart"
              @select="emit('select', $event)"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
