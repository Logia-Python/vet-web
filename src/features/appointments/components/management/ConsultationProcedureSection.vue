<script setup lang="ts">
import AppIcon from '@/shared/components/ui/AppIcon.vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseInput from '@/shared/components/ui/BaseInput.vue'
import BaseSelect from '@/shared/components/ui/BaseSelect.vue'
import {
  affectedSystemOptions,
  createConsultationDiagnosisEntry,
  createConsultationTreatmentEntry,
  createMedicationEntry,
  examOptions,
  severityOptions,
  yesNoOptions,
} from '../../procedureManagement'
import type { AppointmentProcedureManagement, ConsultationTreatmentEntry } from '../../types'

interface Props {
  diagnosisError?: string
}

withDefaults(defineProps<Props>(), {
  diagnosisError: '',
})

const form = defineModel<AppointmentProcedureManagement>({ required: true })

function addDiagnosisEntry(): void {
  form.value.consultationDiagnoses.push(createConsultationDiagnosisEntry())
}

function removeDiagnosisEntry(entryId: string): void {
  if (form.value.consultationDiagnoses.length === 1) return

  form.value.consultationDiagnoses = form.value.consultationDiagnoses.filter(
    (entry) => entry.id !== entryId,
  )
}

function addTreatmentEntry(): void {
  form.value.consultationTreatments.push(createConsultationTreatmentEntry())
}

function removeTreatmentEntry(entryId: string): void {
  form.value.consultationTreatments = form.value.consultationTreatments.filter(
    (entry) => entry.id !== entryId,
  )
}

function addMedicationEntry(treatment: ConsultationTreatmentEntry): void {
  treatment.medications.push(createMedicationEntry())
}

function removeMedicationEntry(treatment: ConsultationTreatmentEntry, medicationId: string): void {
  if (treatment.medications.length === 1) return
  treatment.medications = treatment.medications.filter((entry) => entry.id !== medicationId)
}
</script>

<template>
  <section class="flex flex-col gap-3">
    <div class="flex items-start justify-between gap-3">
      <div>
        <h3 class="text-heading-sm text-content">Evaluación y diagnóstico</h3>
        <p v-if="diagnosisError" class="mt-1 text-body-sm text-feedback-error">
          {{ diagnosisError }}
        </p>
      </div>
      <BaseButton size="sm" variant="secondary" @click="addDiagnosisEntry">
        <AppIcon name="plus" size="sm" />
        Agregar
      </BaseButton>
    </div>

    <div
      v-for="entry in form.consultationDiagnoses"
      :key="entry.id"
      class="grid gap-4 rounded-xl border border-border p-4 md:grid-cols-2"
    >
      <fieldset class="flex flex-col gap-2">
        <legend class="text-label text-content">Sistema afectado</legend>
        <label
          v-for="option in affectedSystemOptions"
          :key="option"
          class="flex items-center gap-2 text-body-sm text-content"
        >
          <input v-model="entry.affectedSystems" type="checkbox" :value="option" />
          {{ option }}
        </label>
      </fieldset>

      <div class="grid gap-3">
        <BaseInput v-model="entry.presumptiveDiagnosis" label="Diagnóstico presuntivo" />
        <BaseInput v-model="entry.definitiveDiagnosis" label="Diagnóstico definitivo" />
        <BaseSelect v-model="entry.severity" label="Gravedad" :options="severityOptions" />
        <BaseSelect
          v-model="entry.requiresHospitalization"
          label="Requiere hospitalización"
          :options="yesNoOptions"
        />
      </div>

      <fieldset class="flex flex-col gap-2 md:col-span-2">
        <legend class="text-label text-content">Exámenes requeridos</legend>
        <div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          <label
            v-for="option in examOptions"
            :key="option"
            class="flex items-center gap-2 text-body-sm text-content"
          >
            <input v-model="entry.requiredExams" type="checkbox" :value="option" />
            {{ option }}
          </label>
        </div>
      </fieldset>

      <div class="flex justify-end md:col-span-2">
        <BaseButton
          size="sm"
          variant="ghost"
          :disabled="form.consultationDiagnoses.length === 1"
          @click="removeDiagnosisEntry(entry.id)"
        >
          <AppIcon name="trash-2" size="sm" />
          Eliminar
        </BaseButton>
      </div>
    </div>
  </section>

  <section class="flex flex-col gap-3">
    <div class="flex items-center justify-between gap-3">
      <h3 class="text-heading-sm text-content">Tratamiento</h3>
      <BaseButton size="sm" variant="secondary" @click="addTreatmentEntry">
        <AppIcon name="plus" size="sm" />
        Agregar
      </BaseButton>
    </div>

    <div
      v-for="entry in form.consultationTreatments"
      :key="entry.id"
      class="grid gap-4 rounded-xl border border-border p-4"
    >
      <BaseInput v-model="entry.indicatedTreatment" label="Tratamiento indicado" />
      <div class="flex flex-col gap-3">
        <div class="flex items-center justify-between gap-3">
          <p class="text-label text-content">Medicamentos</p>
          <BaseButton size="sm" variant="secondary" @click="addMedicationEntry(entry)">
            <AppIcon name="plus" size="sm" />
            Medicamento
          </BaseButton>
        </div>
        <div
          v-for="medication in entry.medications"
          :key="medication.id"
          class="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]"
        >
          <BaseInput v-model="medication.name" label="Nombre" />
          <BaseInput v-model="medication.dose" label="Dosis" />
          <BaseInput v-model="medication.frequency" label="Frecuencia" />
          <div class="flex items-end">
            <BaseButton
              size="sm"
              variant="ghost"
              :disabled="entry.medications.length === 1"
              aria-label="Eliminar medicamento"
              @click="removeMedicationEntry(entry, medication.id)"
            >
              <AppIcon name="trash-2" size="sm" />
            </BaseButton>
          </div>
        </div>
      </div>
      <BaseInput v-model="entry.recommendations" label="Recomendaciones" />
      <BaseInput v-model="entry.restrictions" label="Restricciones" />
      <BaseInput v-model="entry.nextControlDate" label="Próximo control" type="date" />
      <div class="flex justify-end">
        <BaseButton size="sm" variant="ghost" @click="removeTreatmentEntry(entry.id)">
          <AppIcon name="trash-2" size="sm" />
          Eliminar
        </BaseButton>
      </div>
    </div>
  </section>
</template>
