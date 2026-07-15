<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import BaseModal from '@/shared/components/ui/BaseModal.vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseInput from '@/shared/components/ui/BaseInput.vue'
import BaseSelect from '@/shared/components/ui/BaseSelect.vue'
import { usePetsStore } from '@/features/pets/store'
import type { Pet } from '@/features/pets/types'
import type { Appointment, AppointmentType, NewAppointmentForm } from '../types'

interface Props {
  modelValue: boolean
  defaultDate: string
  appointment?: Appointment | null
  mode?: 'create' | 'edit' | 'schedule-again'
}

interface PatientOption {
  petId: string
  label: string
  petName: string
  ownerName: string
  ownerPhone: string
  breed: string
}

const props = withDefaults(defineProps<Props>(), {
  appointment: null,
  mode: 'create',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: [form: NewAppointmentForm]
}>()

const petsStore = usePetsStore()
const patientSearch = ref('')
const isPatientListOpen = ref(false)

function createForm(): NewAppointmentForm {
  if (props.appointment) {
    return {
      petId: props.appointment.petId,
      petName: props.appointment.petName,
      ownerName: props.appointment.ownerName,
      ownerPhone: props.appointment.ownerPhone,
      vetName: props.appointment.vetName,
      date: props.mode === 'schedule-again' ? '' : props.appointment.date,
      startTime: props.appointment.startTime,
      type: props.appointment.type,
      notes: props.appointment.notes,
    }
  }

  return {
    petId: '',
    petName: '',
    ownerName: '',
    ownerPhone: '',
    vetName: '',
    date: props.defaultDate,
    startTime: '',
    type: 'consulta',
    notes: '',
  }
}

const form = ref<NewAppointmentForm>(createForm())

const modalTitle = computed(() => {
  if (props.mode === 'edit') return 'Editar cita'
  if (props.mode === 'schedule-again') return 'Programar nuevamente'
  return 'Nueva cita'
})

const submitLabel = computed(() => {
  if (props.mode === 'edit') return 'Guardar cambios'
  if (props.mode === 'schedule-again') return 'Crear nueva cita'
  return 'Guardar cita'
})

const patientOptions = computed<PatientOption[]>(() =>
  petsStore.pets.map((pet: Pet) => ({
    petId: pet.id,
    label: `${pet.ownerName} - ${pet.name}`,
    petName: pet.name,
    ownerName: pet.ownerName,
    ownerPhone: pet.ownerPhone,
    breed: pet.breed,
  })),
)

const filteredPatientOptions = computed(() => {
  const query = normalize(patientSearch.value)
  if (!query) return patientOptions.value

  return patientOptions.value.filter((option) =>
    normalize(`${option.label} ${option.ownerPhone} ${option.breed}`).includes(query),
  )
})

watch(
  () => [props.modelValue, props.defaultDate, props.appointment] as const,
  () => {
    if (!props.modelValue) return

    form.value = createForm()
    patientSearch.value = getPatientLabel(form.value)
    isPatientListOpen.value = false
  },
  { immediate: true },
)

const typeOptions = [
  { value: 'consulta', label: 'Consulta general' },
  { value: 'vacuna', label: 'Vacunacion' },
  { value: 'cirugia', label: 'Cirugia' },
  { value: 'control', label: 'Control / Seguimiento' },
  { value: 'emergencia', label: 'Emergencia' },
]

const vetOptions = [
  { value: 'Dr. MartÃ­nez', label: 'Dr. MartÃ­nez' },
  { value: 'Dra. LÃ³pez', label: 'Dra. LÃ³pez' },
  { value: 'Dr. Herrera', label: 'Dr. Herrera' },
]

const timeOptions = (() => {
  const opts: { value: string; label: string }[] = []
  for (let h = 8; h < 19; h++) {
    opts.push({ value: `${String(h).padStart(2, '0')}:00`, label: `${String(h).padStart(2, '0')}:00` })
    opts.push({ value: `${String(h).padStart(2, '0')}:30`, label: `${String(h).padStart(2, '0')}:30` })
  }
  return opts
})()

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function getPatientLabel(value: NewAppointmentForm): string {
  if (!value.ownerName && !value.petName) return ''
  return `${value.ownerName} - ${value.petName}`
}

function selectPatient(option: PatientOption) {
  form.value.petId = option.petId
  form.value.petName = option.petName
  form.value.ownerName = option.ownerName
  form.value.ownerPhone = option.ownerPhone
  patientSearch.value = option.label
  isPatientListOpen.value = false
}

function handlePatientSearch() {
  isPatientListOpen.value = true

  if (patientSearch.value === getPatientLabel(form.value)) return

  form.value.petId = ''
  form.value.petName = ''
  form.value.ownerName = ''
  form.value.ownerPhone = ''
}

function handleConfirm() {
  emit('confirm', { ...form.value, type: form.value.type as AppointmentType })
  emit('update:modelValue', false)
}

function handleClose() {
  emit('update:modelValue', false)
}
</script>

<template>
  <BaseModal
    :model-value="modelValue"
    :title="modalTitle"
    size="lg"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <form class="grid grid-cols-1 gap-4 sm:grid-cols-2" @submit.prevent="handleConfirm">
      <div class="flex flex-col gap-1.5 sm:col-span-2">
        <label class="text-label text-content">Propietario y paciente</label>
        <input
          v-model="patientSearch"
          type="text"
          placeholder="Buscar: Luis Perez - Milo"
          class="h-10 w-full rounded-md border border-border bg-surface px-3 text-body-md text-content placeholder:text-content-muted transition-colors focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-600"
          @focus="isPatientListOpen = true"
          @input="handlePatientSearch"
          @keydown.escape="isPatientListOpen = false"
        />

        <div
          v-if="isPatientListOpen"
          class="mt-1 max-h-64 overflow-y-auto rounded-xl border border-border bg-surface py-2 shadow-lg"
        >
          <button
            v-for="option in filteredPatientOptions"
            :key="option.petId"
            type="button"
            class="flex w-full flex-col px-3 py-2 text-left transition-colors hover:bg-zinc-50"
            @click="selectPatient(option)"
          >
            <span class="text-body-md font-medium text-content">{{ option.label }}</span>
            <span class="text-body-sm text-content-muted">
              {{ option.breed }} - {{ option.ownerPhone }}
            </span>
          </button>

          <div
            v-if="filteredPatientOptions.length === 0"
            class="px-3 py-4 text-center text-body-sm text-content-muted"
          >
            Sin pacientes encontrados
          </div>
        </div>

        <p v-if="form.ownerName && form.petName" class="text-body-sm text-content-muted">
          Seleccionado: {{ form.ownerName }} - {{ form.petName }}
        </p>
      </div>

      <BaseInput v-model="form.ownerPhone" label="Telefono" placeholder="310 555 0000" />
      <BaseSelect v-model="form.vetName" label="Veterinario" :options="vetOptions" placeholder="Seleccionar..." />
      <BaseInput v-model="form.date" label="Fecha" type="date" />
      <BaseSelect v-model="form.startTime" label="Hora" :options="timeOptions" placeholder="Seleccionar hora..." />
      <div class="sm:col-span-2">
        <BaseSelect v-model="form.type" label="Motivo de consulta" :options="typeOptions" />
      </div>
      <div class="flex flex-col gap-1.5 sm:col-span-2">
        <label class="text-label text-content">Notas adicionales</label>
        <textarea
          v-model="form.notes"
          rows="2"
          placeholder="Observaciones relevantes..."
          class="w-full rounded-md border border-border bg-surface px-3 py-2 text-body-md text-content placeholder:text-content-muted focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-600"
        />
      </div>
    </form>

    <template #footer>
      <BaseButton variant="secondary" @click="handleClose">Cancelar</BaseButton>
      <BaseButton variant="primary" @click="handleConfirm">
        {{ submitLabel }}
      </BaseButton>
    </template>
  </BaseModal>
</template>