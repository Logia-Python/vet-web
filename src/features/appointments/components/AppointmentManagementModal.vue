<script setup lang="ts">
import { computed, ref, toRaw, watch } from 'vue'
import AppIcon from '@/shared/components/ui/AppIcon.vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseModal from '@/shared/components/ui/BaseModal.vue'
import ConsultationProcedureSection from './management/ConsultationProcedureSection.vue'
import PatientHistoryPanel from './management/PatientHistoryPanel.vue'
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
import type { Appointment, AppointmentProcedureManagement, PatientHistoryRecord } from '../types'

interface Props {
  modelValue: boolean
  appointment: Appointment | null
  initialForm: AppointmentProcedureManagement | null
  historyRecords: PatientHistoryRecord[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  'save-draft': [form: AppointmentProcedureManagement]
  save: [form: AppointmentProcedureManagement]
}>()

const form = ref<AppointmentProcedureManagement | null>(null)
const attemptedSubmit = ref(false)
const isHistoryPanelOpen = ref(true)
const isMobileHistoryModalOpen = ref(false)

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
  () => [props.modelValue, props.appointment?.id, props.initialForm] as const,
  () => {
    if (!props.modelValue || !props.appointment) return

    form.value = props.initialForm
      ? normalizeProcedureForm(props.initialForm, props.appointment)
      : createEmptyProcedureForm(props.appointment)
    attemptedSubmit.value = false
    isHistoryPanelOpen.value = true
    isMobileHistoryModalOpen.value = false
  },
  { immediate: true },
)

function closeWithDraft(): void {
  if (form.value) {
    emit('save-draft', structuredClone(toRaw(form.value)))
  }

  emit('update:modelValue', false)
}

function handleVisibilityChange(value: boolean): void {
  if (!value) {
    closeWithDraft()
    return
  }

  emit('update:modelValue', true)
}

function handleSave(): void {
  attemptedSubmit.value = true
  if (!form.value) return
  if (isConsultation.value && !hasConsultationDiagnosis(form.value)) return
  if (isSurgery.value && !hasValidSurgeryProcedure(form.value)) return

  emit('save', structuredClone(toRaw(form.value)))
  emit('update:modelValue', false)
}
</script>

<template>
  <BaseModal
    :model-value="modelValue"
    title="Gestión del procedimiento"
    title-id="appointment-management-title"
    size="3xl"
    @update:model-value="handleVisibilityChange"
  >
    <template #companion>
      <PatientHistoryPanel
        v-if="isHistoryPanelOpen"
        class="hidden w-80 shrink-0 self-stretch lg:flex xl:w-96"
        :records="historyRecords"
        closable
        @close="isHistoryPanelOpen = false"
      />
    </template>

    <template #header>
      <div class="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-3">
        <h2 id="appointment-management-title" class="text-heading-md text-content">
          Gestión del procedimiento
        </h2>

        <div class="hidden lg:block">
          <BaseButton
            type="button"
            variant="secondary"
            size="sm"
            :aria-expanded="isHistoryPanelOpen"
            @click="isHistoryPanelOpen = !isHistoryPanelOpen"
          >
            <AppIcon name="file-text" size="sm" />
            {{ isHistoryPanelOpen ? 'Ocultar historial' : 'Ver historial' }}
          </BaseButton>
        </div>

        <div class="lg:hidden">
          <BaseButton
            type="button"
            variant="secondary"
            size="sm"
            @click="isMobileHistoryModalOpen = true"
          >
            <AppIcon name="file-text" size="sm" />
            Ver historial
          </BaseButton>
        </div>
      </div>
    </template>

    <div v-if="appointment && form" class="flex flex-col gap-4">
      <div class="min-w-0">
        <form class="flex min-w-0 flex-col gap-6" @submit.prevent="handleSave">
          <div>
            <p class="text-body-sm text-content-muted">{{ appointment.petName }}</p>
            <p class="text-heading-sm text-content">{{ appointment.ownerName }}</p>
          </div>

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
      </div>
    </div>

    <template #footer>
      <BaseButton variant="secondary" @click="closeWithDraft">Cancelar</BaseButton>
      <BaseButton variant="primary" @click="handleSave">Gestionar procedimiento</BaseButton>
    </template>
  </BaseModal>

  <BaseModal
    :model-value="modelValue && isMobileHistoryModalOpen"
    title="Historial del paciente"
    title-id="appointment-history-title"
    size="xl"
    @update:model-value="isMobileHistoryModalOpen = $event"
  >
    <PatientHistoryPanel
      class="min-h-72 border-0 bg-surface shadow-none"
      :records="historyRecords"
      :show-title="false"
    />
  </BaseModal>
</template>
