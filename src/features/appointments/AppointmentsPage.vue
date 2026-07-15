<script setup lang="ts">
import { computed, ref } from 'vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import AppIcon from '@/shared/components/ui/AppIcon.vue'
import CalendarGrid from './components/CalendarGrid.vue'
import NewAppointmentModal from './components/NewAppointmentModal.vue'
import { useAppointmentsStore } from './store'
import type { NewAppointmentForm } from './types'

const store = useAppointmentsStore()
const showModal = ref(false)

const formattedDate = computed(() =>
  new Date(store.selectedDate + 'T00:00:00').toLocaleDateString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }),
)

function handleConfirm(form: NewAppointmentForm) {
  store.addAppointment(form)
  showModal.value = false
}
</script>

<template>
  <div class="appointments-page">
    <!-- Header bar -->
    <div class="appointments-toolbar">
      <!-- Date navigation -->
      <div class="appointments-date-nav">
        <button class="appointments-date-button" aria-label="Día anterior" @click="store.navigateDate('prev')">
          <AppIcon name="chevron-left" size="md" />
        </button>

        <span class="appointments-date-label">
          {{ formattedDate }}
        </span>

        <button class="appointments-date-button" aria-label="Día siguiente" @click="store.navigateDate('next')">
          <AppIcon name="chevron-right" size="md" />
        </button>
      </div>

      <!-- View mode toggle -->
      <div class="appointments-view-switch">
        <button
          v-for="mode in ['day', 'week', 'month'] as const"
          :key="mode"
          :class="[
            'appointments-view-switch__button',
            store.viewMode === mode ? 'appointments-view-switch__button--active' : '',
          ]"
          @click="store.viewMode = mode"
        >
          {{ mode === 'day' ? 'Día' : mode === 'week' ? 'Semana' : 'Mes' }}
        </button>
      </div>

      <div class="flex-1" />

      <!-- Nueva cita -->
      <BaseButton variant="primary" @click="showModal = true">
        <AppIcon name="plus" size="sm" />
        Nueva cita
      </BaseButton>
    </div>

    <!-- Summary row -->
    <div class="appointments-summary-row">
      <p class="appointments-summary">
        <span class="appointments-summary__count">{{ store.appointmentsForSelectedDate.length }}</span>
        citas para hoy
      </p>
    </div>

    <!-- Calendar grid -->
    <CalendarGrid :appointments="store.appointmentsForSelectedDate" :date="store.selectedDate" />

    <!-- New appointment modal -->
    <NewAppointmentModal
      v-model="showModal"
      :default-date="store.selectedDate"
      @confirm="handleConfirm"
    />
  </div>
</template>
