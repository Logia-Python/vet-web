<script setup lang="ts">
import { computed } from 'vue'
import AppointmentCard from './AppointmentCard.vue'
import { addDays, createDate, createTimeSlots, startOfWeek, toDateKey } from '../calendar'
import type { Appointment, ReschedulePayload } from '../types'

interface Props {
  appointments: Appointment[]
  date: string
}

interface WeekDaySummary {
  date: Date
  dateKey: string
  label: string
  shortLabel: string
  appointments: Appointment[]
  isSelected: boolean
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
const weekDaySummaries = computed<WeekDaySummary[]>(() =>
  weekDays.value.map((day) => {
    const dateKey = toDateKey(day)

    return {
      date: day,
      dateKey,
      label: day.toLocaleDateString('es-CO', {
        weekday: 'long',
        day: 'numeric',
        month: 'short',
      }),
      shortLabel: day.toLocaleDateString('es-CO', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      }),
      appointments: getAppointmentsForDate(dateKey),
      isSelected: dateKey === props.date,
    }
  }),
)

function sortAppointments(appointments: Appointment[]): Appointment[] {
  return [...appointments].sort((a, b) => a.startTime.localeCompare(b.startTime))
}

function getAppointmentsForDate(dateKey: string): Appointment[] {
  return sortAppointments(props.appointments.filter((appointment) => appointment.date === dateKey))
}

function getAppointmentsForSlot(dateKey: string, slot: string): Appointment[] {
  return sortAppointments(
    props.appointments.filter(
      (appointment) => appointment.date === dateKey && appointment.startTime === slot,
    ),
  )
}

function getAppointmentCountLabel(count: number): string {
  return count === 1 ? '1 cita' : `${count} citas`
}

function handleDragStart(appointment: Appointment, event: DragEvent): void {
  event.dataTransfer?.setData('text/plain', appointment.id)
  event.dataTransfer?.setData('application/x-appointment-id', appointment.id)
  if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move'
}

function handleDrop(event: DragEvent, date: string, startTime?: string): void {
  const appointmentId =
    event.dataTransfer?.getData('application/x-appointment-id') ||
    event.dataTransfer?.getData('text/plain')

  if (!appointmentId) return

  emit('reschedule', { appointmentId, date, startTime })
}
</script>

<template>
  <div class="flex flex-col gap-3 md:hidden">
    <section
      v-for="day in weekDaySummaries"
      :key="day.dateKey"
      :class="[
        'overflow-hidden rounded-xl border border-border bg-surface',
        day.isSelected && 'border-primary-200 bg-primary-50',
      ]"
      @dragover.prevent
      @drop="handleDrop($event, day.dateKey)"
    >
      <header class="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div class="min-w-0">
          <p class="truncate text-heading-sm capitalize text-content">
            {{ day.label }}
          </p>
          <p class="text-body-sm text-content-muted">
            {{ getAppointmentCountLabel(day.appointments.length) }}
          </p>
        </div>

        <span
          v-if="day.isSelected"
          class="shrink-0 rounded-full bg-primary-100 px-2 py-1 text-label text-primary-700"
        >
          Seleccionado
        </span>
      </header>

      <div v-if="day.appointments.length > 0" class="flex flex-col gap-2 p-3">
        <AppointmentCard
          v-for="apt in day.appointments"
          :key="apt.id"
          :appointment="apt"
          @drag-start="handleDragStart"
          @select="emit('select', $event)"
        />
      </div>

      <p v-else class="px-4 py-5 text-body-sm text-content-muted">Sin citas programadas.</p>
    </section>
  </div>

  <div class="hidden overflow-x-auto rounded-xl border border-border bg-surface md:block">
    <div class="min-w-max lg:min-w-0">
      <div class="flex border-b border-border bg-surface-muted">
        <div class="w-20 shrink-0 border-r border-border px-3 py-3 text-label text-content-muted">
          Hora
        </div>
        <div
          v-for="day in weekDaySummaries"
          :key="day.dateKey"
          :class="[
            'w-40 shrink-0 border-r border-border px-3 py-3 text-center text-label capitalize text-content-muted last:border-r-0 lg:flex-1',
            day.isSelected && 'bg-primary-50 text-primary-900',
          ]"
        >
          {{ day.shortLabel }}
        </div>
      </div>

      <div
        v-for="slot in timeSlots"
        :key="slot"
        class="flex min-h-24 border-b border-border last:border-b-0"
      >
        <div class="w-20 shrink-0 border-r border-border px-3 py-3 text-body-sm text-content-muted">
          {{ slot }}
        </div>

        <div
          v-for="day in weekDaySummaries"
          :key="`${day.dateKey}-${slot}`"
          :class="[
            'min-h-24 w-40 shrink-0 border-r border-border p-2 transition-colors last:border-r-0 hover:bg-surface-muted lg:flex-1',
            day.isSelected && 'bg-primary-50',
          ]"
          @dragover.prevent
          @drop="handleDrop($event, day.dateKey, slot)"
        >
          <div class="flex flex-col gap-2">
            <AppointmentCard
              v-for="apt in getAppointmentsForSlot(day.dateKey, slot)"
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
