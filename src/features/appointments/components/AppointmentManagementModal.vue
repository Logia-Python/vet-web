<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseModal from '@/shared/components/ui/BaseModal.vue'
import ConsultationProcedureSection from './management/ConsultationProcedureSection.vue'
import ProcedureBasicsSection from './management/ProcedureBasicsSection.vue'
import ProcedureTextEntrySection from './management/ProcedureTextEntrySection.vue'
import SurgeryProcedureSection from './management/SurgeryProcedureSection.vue'
import VaccinationProcedureSection from './management/VaccinationProcedureSection.vue'
import VitalSignsSection from './management/VitalSignsSection.vue'
import {
  createEmptyProcedureForm,
  hasConsultationDiagnosis,
  hasValidSurgeryProcedure,
  normalizeProcedureForm,
} from '../procedureManagement'
import type { Appointment, AppointmentProcedureManagement } from '../types'

interface Props {
  modelValue: boolean
  appointment: Appointment | null
  savedForm: AppointmentProcedureManagement | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  save: [form: AppointmentProcedureManagement]
}>()

const form = ref<AppointmentProcedureManagement | null>(null)
const attemptedSubmit = ref(false)

const isConsultation = computed(() => props.appointment?.type === 'consulta')
const isVaccination = computed(() => props.appointment?.type === 'vacuna')
const isSurgery = computed(() => props.appointment?.type === 'cirugia')

const diagnosisError = computed(() => {
  if (!attemptedSubmit.value || !isConsultation.value || !form.value) return ''
  return hasConsultationDiagnosis(form.value)
    ? ''
    : 'La evaluación y diagnóstico es obligatoria para consulta general.'
})

const surgeryError = computed(() => {
  if (!attemptedSubmit.value || !isSurgery.value || !form.value) return ''
  return hasValidSurgeryProcedure(form.value)
    ? ''
    : 'Completa la información obligatoria de cirugía.'
})

watch(
  () => [props.modelValue, props.appointment?.id, props.savedForm] as const,
  () => {
    if (!props.modelValue || !props.appointment) return

    form.value = props.savedForm
      ? normalizeProcedureForm(props.savedForm, props.appointment)
      : createEmptyProcedureForm(props.appointment)
    attemptedSubmit.value = false
  },
  { immediate: true },
)

function close(): void {
  emit('update:modelValue', false)
}

function handleSave(): void {
  attemptedSubmit.value = true
  if (!form.value) return
  if (isConsultation.value && !hasConsultationDiagnosis(form.value)) return
  if (isSurgery.value && !hasValidSurgeryProcedure(form.value)) return

  emit('save', structuredClone(form.value))
  close()
}
</script>

<template>
  <BaseModal
    :model-value="modelValue"
    title="Gestión del procedimiento"
    size="2xl"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <form v-if="appointment && form" class="flex flex-col gap-6" @submit.prevent="handleSave">
      <ProcedureBasicsSection v-model="form" :appointment="appointment" />

      <ProcedureTextEntrySection
        v-model="form.symptoms"
        title="Síntomas reportados"
        remove-label="Eliminar síntoma"
      />
      <ProcedureTextEntrySection
        v-model="form.relevantHistory"
        title="Antecedentes relevantes"
        remove-label="Eliminar antecedente"
      />
      <VitalSignsSection v-model="form.vitalSigns" />

      <ConsultationProcedureSection
        v-if="isConsultation"
        v-model="form"
        :diagnosis-error="diagnosisError"
      />

      <template v-else>
        <ProcedureTextEntrySection
          v-model="form.evaluationNotes"
          title="Evaluación y diagnóstico"
          remove-label="Eliminar evaluación"
        />
        <ProcedureTextEntrySection
          v-model="form.treatmentNotes"
          title="Tratamiento"
          remove-label="Eliminar tratamiento"
        />
      </template>

      <SurgeryProcedureSection v-if="isSurgery" v-model="form.surgery" :error="surgeryError" />
      <VaccinationProcedureSection v-if="isVaccination" v-model="form.vaccination" />

      <ProcedureTextEntrySection
        v-model="form.observations"
        title="Observaciones"
        remove-label="Eliminar observación"
      />
    </form>

    <template #footer>
      <BaseButton variant="secondary" @click="close">Cancelar</BaseButton>
      <BaseButton variant="primary" @click="handleSave">Guardar gestión</BaseButton>
    </template>
  </BaseModal>
</template>
