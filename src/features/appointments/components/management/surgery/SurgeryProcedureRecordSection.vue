<script setup lang="ts">
import AppIcon from '@/shared/components/ui/AppIcon.vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseInput from '@/shared/components/ui/BaseInput.vue'
import BaseSelect from '@/shared/components/ui/BaseSelect.vue'
import { createSurgeryMedicationEntry, yesNoOptions } from '../../../procedureManagement'
import type { SurgeryProcedure } from '../../../types'

const surgery = defineModel<SurgeryProcedure>({ required: true })

function addMedicationEntry(): void {
  surgery.value.administeredMedications.push(createSurgeryMedicationEntry())
}

function removeMedicationEntry(medicationId: string): void {
  if (surgery.value.administeredMedications.length === 1) return

  surgery.value.administeredMedications = surgery.value.administeredMedications.filter(
    (entry) => entry.id !== medicationId,
  )
}
</script>

<template>
  <div class="grid gap-3 md:grid-cols-2">
    <h4 class="text-label text-content-muted md:col-span-2">Registro del procedimiento</h4>
    <BaseInput v-model="surgery.startTime" label="Hora de inicio" type="time" />
    <BaseInput v-model="surgery.endTime" label="Hora de finalización" type="time" />
    <div class="flex flex-col gap-1.5 md:col-span-2">
      <label class="text-label text-content">Técnica utilizada</label>
      <textarea
        v-model="surgery.techniqueUsed"
        rows="2"
        class="w-full rounded-md border border-border bg-surface px-3 py-2 text-body-md text-content focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-600"
      />
    </div>
    <div class="flex flex-col gap-1.5 md:col-span-2">
      <label class="text-label text-content">Hallazgos quirúrgicos</label>
      <textarea
        v-model="surgery.surgicalFindings"
        rows="2"
        class="w-full rounded-md border border-border bg-surface px-3 py-2 text-body-md text-content focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-600"
      />
    </div>
    <div class="flex flex-col gap-3 md:col-span-2">
      <div class="flex items-center justify-between gap-3">
        <p class="text-label text-content">Medicamentos administrados</p>
        <BaseButton size="sm" variant="secondary" @click="addMedicationEntry">
          <AppIcon name="plus" size="sm" />
          Medicamento
        </BaseButton>
      </div>
      <div
        v-for="medication in surgery.administeredMedications"
        :key="medication.id"
        class="grid gap-3 md:grid-cols-[1fr_1fr_1fr_8rem_auto]"
      >
        <BaseInput v-model="medication.medication" label="Medicamento" />
        <BaseInput v-model="medication.dose" label="Dosis" />
        <BaseInput v-model="medication.route" label="Vía" />
        <BaseInput v-model="medication.time" label="Hora" type="time" />
        <div class="flex items-end">
          <BaseButton
            size="sm"
            variant="ghost"
            :disabled="surgery.administeredMedications.length === 1"
            aria-label="Eliminar medicamento administrado"
            @click="removeMedicationEntry(medication.id)"
          >
            <AppIcon name="trash-2" size="sm" />
          </BaseButton>
        </div>
      </div>
    </div>
    <div class="flex flex-col gap-1.5 md:col-span-2">
      <label class="text-label text-content">Complicaciones</label>
      <textarea
        v-model="surgery.complications"
        rows="2"
        class="w-full rounded-md border border-border bg-surface px-3 py-2 text-body-md text-content focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-600"
      />
    </div>
    <BaseSelect
      v-model="surgery.samplesTaken"
      label="Muestras tomadas"
      :options="yesNoOptions"
      placeholder="Seleccionar"
    />
    <BaseInput
      v-if="surgery.samplesTaken === 'si'"
      v-model="surgery.sampleDescription"
      label="Descripción de muestras"
    />
  </div>
</template>
