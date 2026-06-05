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
  <div class="flex flex-col gap-6">
    <!-- Header bar -->
    <div class="flex flex-wrap items-center gap-3">
      <!-- Date navigation -->
      <div class="flex items-center gap-2">
        <button
          class="rounded-md border border-border p-2 text-content-muted transition-colors hover:bg-zinc-50 hover:text-content"
          aria-label="Día anterior"
          @click="store.navigateDate('prev')"
        >
          <AppIcon name="chevron-left" size="md" />
        </button>

        <span class="min-w-48 text-center text-body-md font-medium capitalize text-content">
          {{ formattedDate }}
        </span>

        <button
          class="rounded-md border border-border p-2 text-content-muted transition-colors hover:bg-zinc-50 hover:text-content"
          aria-label="Día siguiente"
          @click="store.navigateDate('next')"
        >
          <AppIcon name="chevron-right" size="md" />
        </button>
      </div>

      <!-- View mode toggle -->
      <div class="flex overflow-hidden rounded-md border border-border">
        <button
          v-for="mode in ['day', 'week', 'month'] as const"
          :key="mode"
          :class="[
            'px-4 py-2 text-body-sm font-medium transition-colors',
            store.viewMode === mode
              ? 'bg-primary-700 text-content-inverted'
              : 'bg-surface text-content-muted hover:bg-zinc-50 hover:text-content',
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
    <div class="flex items-center gap-2">
      <p class="text-body-md text-content-muted">
        <span class="font-semibold text-content">{{ store.appointmentsForSelectedDate.length }}</span>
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
