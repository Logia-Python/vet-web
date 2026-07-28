<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseModal from '@/shared/components/ui/BaseModal.vue'
import BaseSelect from '@/shared/components/ui/BaseSelect.vue'
import AppIcon from '@/shared/components/ui/AppIcon.vue'
import { usePetsStore } from '@/features/pets/store'
import CalendarGrid from './components/CalendarGrid.vue'
import AppointmentDetailModal from './components/AppointmentDetailModal.vue'
import AppointmentManagementModal from './components/AppointmentManagementModal.vue'
import NewAppointmentModal from './components/NewAppointmentModal.vue'
import { createPatientHistoryRecord } from './procedureHistory'
import { useAppointmentsStore } from './store'
import type {
  Appointment,
  AppointmentProcedureManagement,
  AppointmentStatus,
  NewAppointmentForm,
  PatientHistoryRecord,
} from './types'

type StatusFilter = 'all' | AppointmentStatus

interface ReschedulePayload {
  appointmentId: string
  date: string
  startTime?: string
}

const store = useAppointmentsStore()
const petsStore = usePetsStore()
const showModal = ref(false)
const showDetailModal = ref(false)
const showDatePicker = ref(false)
const showRescheduleModal = ref(false)
const showManagementModal = ref(false)
const selectedAppointmentId = ref<string | null>(null)
const managementAppointmentId = ref<string | null>(null)
const editingAppointmentId = ref<string | null>(null)
const scheduleAgainAppointment = ref<Appointment | null>(null)
const pendingReschedule = ref<ReschedulePayload | null>(null)
const statusFilter = ref<StatusFilter>('all')
const doctorFilter = ref('all')
const patientFilter = ref('all')
const now = ref(new Date())
let nowTimer: number | undefined

const statusOptions: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'completed', label: 'Completadas' },
  { value: 'in-progress', label: 'En curso' },
  { value: 'scheduled', label: 'Programadas' },
  { value: 'cancelled', label: 'Canceladas' },
]

const statusPillClasses: Record<StatusFilter, string> = {
  all: 'bg-[#FFF7F0] border-[#F0D0B8] text-[#7A3E22]',
  completed: 'bg-[#E8F8F1] border-[#9FE1CB] text-[#085041]',
  'in-progress': 'bg-[#FFF3E0] border-[#FAC775] text-[#633806]',
  scheduled: 'bg-[#F3F0FB] border-[#AFA9EC] text-[#3C3489]',
  cancelled: 'bg-[#FEF2F2] border-[#FCA5A5] text-[#7F1D1D]',
}

const inactivePillClass = 'bg-white border-[#F0D0B8] text-[#A06040] hover:bg-[#FFF7F0]'

const selectedAppointment = computed(
  () =>
    store.appointments.find((appointment) => appointment.id === selectedAppointmentId.value) ??
    null,
)

const editingAppointment = computed(
  () =>
    store.appointments.find((appointment) => appointment.id === editingAppointmentId.value) ?? null,
)

const managementAppointment = computed(
  () =>
    store.appointments.find((appointment) => appointment.id === managementAppointmentId.value) ??
    null,
)

const managementForm = computed(() => {
  if (!managementAppointmentId.value) return null

  return store.getProcedureManagementForm(managementAppointmentId.value)
})

const managementHistoryRecords = computed<PatientHistoryRecord[]>(() => {
  const appointment = managementAppointment.value
  if (!appointment?.petId) return []

  return petsStore.getRecordsForPet(appointment.petId).map((record) => ({
    id: record.id,
    date: record.date,
    vetName: record.vetName,
    diagnosis: record.diagnosis,
    treatment: record.treatment,
    notes: record.notes,
    details: record.details,
  }))
})

const appointmentForForm = computed(
  () => editingAppointment.value ?? scheduleAgainAppointment.value,
)
const appointmentFormMode = computed(() => {
  if (editingAppointmentId.value) return 'edit'
  if (scheduleAgainAppointment.value) return 'schedule-again'
  return 'create'
})

const rescheduleAppointment = computed(
  () =>
    store.appointments.find(
      (appointment) => appointment.id === pendingReschedule.value?.appointmentId,
    ) ?? null,
)

function createDate(date: string): Date {
  return new Date(date + 'T00:00:00')
}

function startOfWeek(date: Date): Date {
  const start = new Date(date)
  const day = start.getDay()
  start.setDate(start.getDate() + (day === 0 ? -6 : 1 - day))
  return start
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

function toDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function timeToMinutes(time: string): number {
  const [hour, minute] = time.split(':').map(Number)
  return hour * 60 + minute
}

function minutesToTime(minutes: number): string {
  const hour = Math.floor(minutes / 60) % 24
  const minute = minutes % 60
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
}

const periodAppointments = computed(() => {
  const selectedDate = createDate(store.selectedDate)

  if (store.viewMode === 'day') {
    return store.appointments.filter((appointment) => appointment.date === store.selectedDate)
  }

  if (store.viewMode === 'week') {
    const start = startOfWeek(selectedDate)
    const end = addDays(start, 6)

    return store.appointments.filter((appointment) => {
      const date = createDate(appointment.date)
      return date >= start && date <= end
    })
  }

  return store.appointments.filter((appointment) => {
    const date = createDate(appointment.date)
    return (
      date.getFullYear() === selectedDate.getFullYear() &&
      date.getMonth() === selectedDate.getMonth()
    )
  })
})

const doctorOptions = computed(() => {
  const doctors = Array.from(
    new Set(periodAppointments.value.map((appointment) => appointment.vetName)),
  ).sort((a, b) => a.localeCompare(b))

  return [
    { value: 'all', label: 'Todos los doctores' },
    ...doctors.map((doctor) => ({ value: doctor, label: doctor })),
  ]
})

const patientOptions = computed(() => {
  const patients = Array.from(
    new Set(periodAppointments.value.map((appointment) => appointment.petName)),
  ).sort((a, b) => a.localeCompare(b))

  return [
    { value: 'all', label: 'Todos los pacientes' },
    ...patients.map((patient) => ({ value: patient, label: patient })),
  ]
})

const filteredAppointments = computed(() =>
  periodAppointments.value.filter((appointment) => {
    const matchesStatus = statusFilter.value === 'all' || appointment.status === statusFilter.value
    const matchesDoctor = doctorFilter.value === 'all' || appointment.vetName === doctorFilter.value
    const matchesPatient =
      patientFilter.value === 'all' || appointment.petName === patientFilter.value

    return matchesStatus && matchesDoctor && matchesPatient
  }),
)

const currentWindow = computed(() => {
  const start = now.value.getHours() * 60 + now.value.getMinutes()
  return {
    start,
    end: start + 120,
  }
})

const isCurrentDayView = computed(
  () => store.viewMode === 'day' && store.selectedDate === toDateKey(now.value),
)

const nowWindowLabel = computed(
  () => `${minutesToTime(currentWindow.value.start)} - ${minutesToTime(currentWindow.value.end)}`,
)

const nowAppointments = computed(() => {
  if (!isCurrentDayView.value) return []

  return filteredAppointments.value
    .filter((appointment) => {
      const start = timeToMinutes(appointment.startTime)
      return start >= currentWindow.value.start && start < currentWindow.value.end
    })
    .sort((a, b) => a.startTime.localeCompare(b.startTime))
})

const nextNowAppointment = computed(() => nowAppointments.value[0] ?? null)

const periodLabel = computed(() => {
  const selectedDate = createDate(store.selectedDate)

  if (store.viewMode === 'day') {
    return selectedDate.toLocaleDateString('es-CO', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  if (store.viewMode === 'week') {
    const start = startOfWeek(selectedDate)
    const end = addDays(start, 6)
    const startLabel = start.toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })
    const endLabel = end.toLocaleDateString('es-CO', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })

    return `${startLabel} - ${endLabel}`
  }

  return selectedDate.toLocaleDateString('es-CO', {
    month: 'long',
    year: 'numeric',
  })
})

const summaryLabel = computed(() => {
  if (store.viewMode === 'day') return 'citas para este dia'
  if (store.viewMode === 'week') return 'citas para esta semana'
  return 'citas para este mes'
})

const pendingDateLabel = computed(() => {
  if (!pendingReschedule.value) return ''

  return createDate(pendingReschedule.value.date).toLocaleDateString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
})

const pendingTimeLabel = computed(() => {
  const appointment = rescheduleAppointment.value
  const startTime = pendingReschedule.value?.startTime ?? appointment?.startTime
  if (!startTime) return ''

  return `${startTime} - ${getEndTime(startTime)}`
})

function getEndTime(startTime: string): string {
  const endHour = parseInt(startTime.split(':')[0])
  const endMin = parseInt(startTime.split(':')[1]) + 30
  return `${String(endHour + Math.floor(endMin / 60)).padStart(2, '0')}:${String(endMin % 60).padStart(2, '0')}`
}

function handleConfirm(form: NewAppointmentForm) {
  if (editingAppointmentId.value) {
    store.updateAppointment(editingAppointmentId.value, form)
  } else {
    store.addAppointment(form)
  }

  editingAppointmentId.value = null
  scheduleAgainAppointment.value = null
  showModal.value = false
}

function openCreateModal() {
  editingAppointmentId.value = null
  scheduleAgainAppointment.value = null
  showModal.value = true
}

function handleSelectAppointment(appointment: Appointment) {
  selectedAppointmentId.value = appointment.id
  showDetailModal.value = true
}

function handleEditAppointment(appointment: Appointment) {
  editingAppointmentId.value = appointment.id
  scheduleAgainAppointment.value = null
  showDetailModal.value = false
  showModal.value = true
}

function handleCancelAppointment(appointment: Appointment) {
  store.cancelAppointment(appointment.id)
}

function handleScheduleAgain(appointment: Appointment) {
  editingAppointmentId.value = null
  scheduleAgainAppointment.value = {
    ...appointment,
    id: `schedule-again-${appointment.id}`,
    date: '',
    status: 'scheduled',
  }
  showDetailModal.value = false
  showModal.value = true
}

function handleManageAppointment(appointment: Appointment) {
  managementAppointmentId.value = appointment.id
  showDetailModal.value = false
  showManagementModal.value = true
}

function handleSaveManagementForm(form: AppointmentProcedureManagement) {
  store.saveProcedureManagementForm(form)
  showManagementModal.value = false

  const appointment = managementAppointment.value
  if (!appointment?.petId) return

  petsStore.upsertMedicalRecord({
    ...createPatientHistoryRecord(appointment, form),
    petId: appointment.petId,
  })
}

function handleSaveManagementDraft(form: AppointmentProcedureManagement) {
  store.saveProcedureManagementDraft(form)
  showManagementModal.value = false
}

function handleRescheduleAppointment(payload: {
  appointmentId: string
  date: string
  startTime?: string
}) {
  const appointment = store.appointments.find((item) => item.id === payload.appointmentId)
  if (!appointment) return
  if (appointment.status === 'completed' || appointment.status === 'cancelled') return

  const nextStartTime = payload.startTime ?? appointment.startTime
  const isSameDate = appointment.date === payload.date
  const isSameTime = appointment.startTime === nextStartTime
  if (isSameDate && isSameTime) return

  pendingReschedule.value = payload
  showRescheduleModal.value = true
}

function confirmRescheduleAppointment() {
  if (!pendingReschedule.value) return

  store.rescheduleAppointment(
    pendingReschedule.value.appointmentId,
    pendingReschedule.value.date,
    pendingReschedule.value.startTime,
  )

  showRescheduleModal.value = false
  pendingReschedule.value = null
}

function cancelRescheduleAppointment() {
  showRescheduleModal.value = false
  pendingReschedule.value = null
}

onMounted(() => {
  nowTimer = window.setInterval(() => {
    now.value = new Date()
  }, 60_000)
})

onUnmounted(() => {
  if (nowTimer) window.clearInterval(nowTimer)
})
</script>

<template>
  <Teleport to="#page-header-actions">
    <div class="flex items-center gap-2">
      <button
        class="rounded-md border border-border p-2 text-content-muted transition-colors hover:bg-zinc-50 hover:text-content"
        aria-label="Periodo anterior"
        @click="store.navigateDate('prev')"
      >
        <AppIcon name="chevron-left" size="md" />
      </button>

      <div class="relative">
        <button
          type="button"
          class="flex min-w-56 items-center justify-center gap-2 rounded-md border border-border bg-zinc-50 px-3 py-2 text-body-md font-medium capitalize text-content transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
          aria-label="Seleccionar fecha"
          @click="showDatePicker = !showDatePicker"
        >
          <AppIcon name="calendar" size="sm" />
          <span class="truncate">{{ periodLabel }}</span>
        </button>

        <div
          v-if="showDatePicker"
          class="absolute left-1/2 top-11 z-30 w-64 -translate-x-1/2 rounded-xl border border-border bg-surface p-3 shadow-lg"
        >
          <label class="mb-2 block text-label text-content">Seleccionar fecha</label>
          <input
            v-model="store.selectedDate"
            type="date"
            class="h-10 w-full rounded-md border border-border bg-surface px-3 text-body-md text-content focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-600"
            @change="showDatePicker = false"
          />
        </div>
      </div>

      <button
        class="rounded-md border border-border p-2 text-content-muted transition-colors hover:bg-zinc-50 hover:text-content"
        aria-label="Periodo siguiente"
        @click="store.navigateDate('next')"
      >
        <AppIcon name="chevron-right" size="md" />
      </button>
    </div>
  </Teleport>

  <div class="flex flex-col gap-6">
    <div class="flex flex-wrap items-center gap-3">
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
          {{ mode === 'day' ? 'Dia' : mode === 'week' ? 'Semana' : 'Mes' }}
        </button>
      </div>

      <div class="flex min-w-64 flex-1 justify-center">
        <div
          v-if="isCurrentDayView"
          class="flex w-full max-w-2xl items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 shadow-sm"
        >
          <div
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700"
          >
            <AppIcon name="clock" size="md" />
          </div>

          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p class="text-body-sm font-semibold text-amber-900">Ahora</p>
              <p class="text-body-sm text-amber-700">{{ nowWindowLabel }}</p>
            </div>
            <p class="truncate text-body-sm text-amber-800">
              <template v-if="nextNowAppointment">
                {{ nowAppointments.length }} en foco - Proxima: {{ nextNowAppointment.startTime }}
                {{ nextNowAppointment.petName }} con {{ nextNowAppointment.vetName }}
              </template>
              <template v-else> Sin citas en las proximas 2 horas </template>
            </p>
          </div>
        </div>
      </div>

      <BaseButton variant="primary" @click="openCreateModal">
        <AppIcon name="plus" size="sm" />
        Nueva cita
      </BaseButton>
    </div>

    <div class="flex items-center gap-2">
      <p class="text-body-md text-content-muted">
        <span class="font-semibold text-content">{{ filteredAppointments.length }}</span>
        {{ summaryLabel }}
      </p>
    </div>

    <div class="flex flex-col gap-3 rounded-xl border border-[#F0D0B8] bg-[#FFFDFB] p-4">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="option in statusOptions"
          :key="option.value"
          type="button"
          :class="[
            'rounded-full border px-3 py-1.5 text-body-sm font-medium transition-colors',
            statusFilter === option.value ? statusPillClasses[option.value] : inactivePillClass,
          ]"
          @click="statusFilter = option.value"
        >
          {{ option.label }}
        </button>
      </div>

      <div class="grid gap-3 md:grid-cols-2">
        <BaseSelect v-model="doctorFilter" label="Doctor" :options="doctorOptions" />

        <BaseSelect v-model="patientFilter" label="Paciente" :options="patientOptions" />
      </div>
    </div>

    <div
      v-if="filteredAppointments.length === 0"
      class="rounded-xl border border-dashed border-[#F0D0B8] bg-white px-6 py-10 text-center"
    >
      <p class="text-heading-sm text-content">Sin citas con estos filtros</p>
      <p class="mt-1 text-body-md text-content-muted">
        Ajusta el estado, doctor o paciente para ver citas en este periodo.
      </p>
    </div>

    <CalendarGrid
      v-else
      :appointments="filteredAppointments"
      :date="store.selectedDate"
      :view-mode="store.viewMode"
      @reschedule="handleRescheduleAppointment"
      @select="handleSelectAppointment"
    />

    <AppointmentDetailModal
      v-model="showDetailModal"
      :appointment="selectedAppointment"
      @edit="handleEditAppointment"
      @cancel="handleCancelAppointment"
      @manage="handleManageAppointment"
      @reschedule-new="handleScheduleAgain"
    />

    <AppointmentManagementModal
      v-model="showManagementModal"
      :appointment="managementAppointment"
      :history-records="managementHistoryRecords"
      :initial-form="managementForm"
      @save-draft="handleSaveManagementDraft"
      @save="handleSaveManagementForm"
    />

    <BaseModal
      v-model="showRescheduleModal"
      title="Confirmar reprogramacion"
      size="md"
      @update:model-value="!$event && cancelRescheduleAppointment()"
    >
      <div v-if="rescheduleAppointment && pendingReschedule" class="flex flex-col gap-4">
        <div>
          <p class="text-heading-sm text-content">{{ rescheduleAppointment.petName }}</p>
          <p class="text-body-md text-content-muted">
            {{ rescheduleAppointment.ownerName }} - {{ rescheduleAppointment.vetName }}
          </p>
        </div>

        <div class="grid gap-3">
          <div class="rounded-lg border border-border bg-zinc-50 p-3">
            <p class="text-label text-content-muted">Horario actual</p>
            <p class="text-body-md font-medium text-content">
              {{
                createDate(rescheduleAppointment.date).toLocaleDateString('es-CO', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })
              }}
            </p>
            <p class="text-body-sm text-content-muted">
              {{ rescheduleAppointment.startTime }} - {{ rescheduleAppointment.endTime }}
            </p>
          </div>

          <div class="rounded-lg border border-primary-200 bg-primary-50 p-3">
            <p class="text-label text-primary-700">Nuevo horario</p>
            <p class="text-body-md font-medium capitalize text-primary-900">
              {{ pendingDateLabel }}
            </p>
            <p class="text-body-sm text-primary-700">{{ pendingTimeLabel }}</p>
          </div>
        </div>

        <p class="text-body-sm text-content-muted">
          La cita solo se actualizara cuando confirmes este cambio.
        </p>
      </div>

      <template #footer>
        <BaseButton variant="secondary" @click="cancelRescheduleAppointment">
          Mantener horario
        </BaseButton>
        <BaseButton variant="primary" @click="confirmRescheduleAppointment">
          Confirmar cambio
        </BaseButton>
      </template>
    </BaseModal>

    <NewAppointmentModal
      v-model="showModal"
      :default-date="store.selectedDate"
      :appointment="appointmentForForm"
      :mode="appointmentFormMode"
      @confirm="handleConfirm"
    />
  </div>
</template>
