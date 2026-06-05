<script setup lang="ts">
import { ref } from 'vue'
import BaseModal from '@/shared/components/ui/BaseModal.vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseInput from '@/shared/components/ui/BaseInput.vue'
import BaseSelect from '@/shared/components/ui/BaseSelect.vue'
import type { NewAppointmentForm, AppointmentType } from '../types'

interface Props {
  modelValue: boolean
  defaultDate: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: [form: NewAppointmentForm]
}>()

const form = ref<NewAppointmentForm>({
  petName: '',
  ownerName: '',
  ownerPhone: '',
  vetName: '',
  date: props.defaultDate,
  startTime: '',
  type: 'consulta',
  notes: '',
})

const typeOptions = [
  { value: 'consulta',   label: 'Consulta general' },
  { value: 'vacuna',     label: 'Vacunación' },
  { value: 'cirugia',    label: 'Cirugía' },
  { value: 'control',    label: 'Control / Seguimiento' },
  { value: 'emergencia', label: 'Emergencia' },
]

const vetOptions = [
  { value: 'Dr. Martínez', label: 'Dr. Martínez' },
  { value: 'Dra. López',   label: 'Dra. López' },
  { value: 'Dr. Herrera',  label: 'Dr. Herrera' },
]

const timeOptions = (() => {
  const opts: { value: string; label: string }[] = []
  for (let h = 8; h < 19; h++) {
    opts.push({ value: `${String(h).padStart(2, '0')}:00`, label: `${String(h).padStart(2, '0')}:00` })
    opts.push({ value: `${String(h).padStart(2, '0')}:30`, label: `${String(h).padStart(2, '0')}:30` })
  }
  return opts
})()

function handleConfirm() {
  emit('confirm', { ...form.value, type: form.value.type as AppointmentType })
  emit('update:modelValue', false)
}

function handleClose() {
  emit('update:modelValue', false)
}
</script>

<template>
  <BaseModal :model-value="modelValue" title="Nueva cita" size="lg" @update:model-value="emit('update:modelValue', $event)">
    <form class="grid grid-cols-2 gap-4" @submit.prevent="handleConfirm">
      <BaseInput v-model="form.petName"   label="Nombre del paciente" placeholder="Ej: Luna" />
      <BaseInput v-model="form.ownerName" label="Propietario"         placeholder="Nombre completo" />
      <BaseInput v-model="form.ownerPhone" label="Teléfono"           placeholder="310 555 0000" />
      <BaseSelect v-model="form.vetName"  label="Veterinario"         :options="vetOptions" placeholder="Seleccionar..." />
      <BaseInput v-model="form.date"      label="Fecha"               type="date" />
      <BaseSelect v-model="form.startTime" label="Hora"               :options="timeOptions" placeholder="Seleccionar hora..." />
      <div class="col-span-2">
        <BaseSelect v-model="form.type"   label="Motivo de consulta"  :options="typeOptions" />
      </div>
      <div class="col-span-2 flex flex-col gap-1.5">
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
      <BaseButton variant="primary" @click="handleConfirm">Guardar cita</BaseButton>
    </template>
  </BaseModal>
</template>
