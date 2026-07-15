<script setup lang="ts">
import { computed } from 'vue'
import { MONTH_APPOINTMENT_CLASSES, canModifyAppointment } from '../display'
import { addDays, createDate, startOfWeek, toDateKey } from '../calendar'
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

const selectedDate = computed(() => createDate(props.date))
const weekDays = computed(() => {
  const start = startOfWeek(selectedDate.value)
  return Array.from({ length: 7 }, (_, index) => addDays(start, index))
})
const monthDays = computed(() => {
  const firstDay = new Date(selectedDate.value.getFullYear(), selectedDate.value.getMonth(), 1)
  const start = startOfWeek(firstDay)
  return Array.from({ length: 42 }, (_, index) => addDays(start, index))
})
const monthWeekDayLabels = computed(() =>
  weekDays.value.map((day) => day.toLocaleDateString('es-CO', { weekday: 'short' })),
)

function isSelectedDay(date: Date): boolean {
  return toDateKey(date) === props.date
}

function isCurrentMonth(date: Date): boolean {
  return (
    date.getFullYear() === selectedDate.value.getFullYear() &&
    date.getMonth() === selectedDate.value.getMonth()
  )
}

function sortAppointments(appointments: Appointment[]): Appointment[] {
  return [...appointments].sort((a, b) => a.startTime.localeCompare(b.startTime))
}

function getAppointmentsForDate(date: Date): Appointment[] {
  return sortAppointments(props.appointments.filter((appointment) => appointment.date === toDateKey(date)))
}

function handleDragStart(appointment: Appointment, event: DragEvent): void {
  event.dataTransfer?.setData('text/plain', appointment.id)
  event.dataTransfer?.setData('application/x-appointment-id', appointment.id)
  if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move'
}

function handleDrop(event: DragEvent, date: string): void {
  const appointmentId =
    event.dataTransfer?.getData('application/x-appointment-id') ||
    event.dataTransfer?.getData('text/plain')

  if (!appointmentId) return

  emit('reschedule', { appointmentId, date })
}
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-border bg-surface">
    <div class="grid grid-cols-7 border-b border-border bg-surface-muted">
      <div
        v-for="label in monthWeekDayLabels"
        :key="label"
        class="border-r border-border px-3 py-3 text-center text-label capitalize text-content-muted last:border-r-0"
      >
        {{ label }}
      </div>
    </div>

    <div class="grid grid-cols-7">
      <div
        v-for="day in monthDays"
        :key="toDateKey(day)"
        :class="[
          'min-h-32 border-r border-b border-border p-2 transition-colors last:border-r-0 hover:bg-surface-muted',
          !isCurrentMonth(day) && 'bg-surface-muted text-content-muted',
          isSelectedDay(day) && 'bg-primary-50',
        ]"
        @dragover.prevent
        @drop="handleDrop($event, toDateKey(day))"
      >
        <p
          :class="[
            'mb-2 text-body-sm font-medium',
            isCurrentMonth(day) ? 'text-content' : 'text-content-muted',
          ]"
        >
          {{ day.getDate() }}
        </p>

        <div class="flex flex-col gap-1">
          <button
            v-for="apt in getAppointmentsForDate(day)"
            :key="apt.id"
            type="button"
            :draggable="canModifyAppointment(apt)"
            :class="[
              'w-full truncate rounded-md px-2 py-0.5 text-left text-body-sm font-medium',
              'transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600',
              canModifyAppointment(apt) ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer',
              MONTH_APPOINTMENT_CLASSES[apt.status],
            ]"
            @click="emit('select', apt)"
            @dragstart="handleDragStart(apt, $event)"
          >
            {{ apt.startTime }} {{ apt.petName }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
