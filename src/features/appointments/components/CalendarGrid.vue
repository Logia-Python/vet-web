<script setup lang="ts">
import DayCalendarView from './DayCalendarView.vue'
import MonthCalendarView from './MonthCalendarView.vue'
import WeekCalendarView from './WeekCalendarView.vue'
import type { Appointment, AppointmentViewMode, ReschedulePayload } from '../types'

interface Props {
  appointments: Appointment[]
  date: string
  viewMode: AppointmentViewMode
}

defineProps<Props>()

defineEmits<{
  select: [appointment: Appointment]
  reschedule: [payload: ReschedulePayload]
}>()
</script>

<template>
  <DayCalendarView
    v-if="viewMode === 'day'"
    :appointments="appointments"
    :date="date"
    @reschedule="$emit('reschedule', $event)"
    @select="$emit('select', $event)"
  />

  <WeekCalendarView
    v-else-if="viewMode === 'week'"
    :appointments="appointments"
    :date="date"
    @reschedule="$emit('reschedule', $event)"
    @select="$emit('select', $event)"
  />

  <MonthCalendarView
    v-else
    :appointments="appointments"
    :date="date"
    @reschedule="$emit('reschedule', $event)"
    @select="$emit('select', $event)"
  />
</template>
