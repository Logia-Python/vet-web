<script setup lang="ts">
import BaseInput from '@/shared/components/ui/BaseInput.vue'
import BaseSelect from '@/shared/components/ui/BaseSelect.vue'
import {
  applicationZoneOptions,
  routeOptions,
  vaccineDiseaseMap,
  vaccineOptions,
  yesNoOptions,
} from '../../procedureManagement'
import type { VaccinationProcedure } from '../../types'

const vaccination = defineModel<VaccinationProcedure>({ required: true })

function handleVaccineChange(value: string): void {
  vaccination.value.vaccineApplied = value
  vaccination.value.coveredDiseases = vaccineDiseaseMap[value] ?? ''
}
</script>

<template>
  <section class="grid gap-3 rounded-xl border border-border p-4 md:grid-cols-2">
    <div class="md:col-span-2">
      <h3 class="text-heading-sm text-content">Vacunación</h3>
    </div>
    <BaseSelect
      :model-value="vaccination.vaccineApplied"
      label="Vacuna aplicada"
      :options="vaccineOptions"
      placeholder="Seleccionar vacuna"
      @update:model-value="handleVaccineChange"
    />
    <BaseInput v-model="vaccination.coveredDiseases" label="Enfermedades cubiertas" disabled />
    <BaseInput v-model="vaccination.manufacturer" label="Laboratorio/fabricante" />
    <BaseInput v-model="vaccination.lotNumber" label="Número de lote" />
    <BaseInput v-model="vaccination.expirationDate" label="Fecha de vencimiento" type="date" />
    <BaseInput v-model="vaccination.doseApplied" label="Dosis aplicada" type="number" />
    <BaseSelect
      v-model="vaccination.administrationRoute"
      label="Vía de administración"
      :options="routeOptions"
    />
    <BaseSelect
      v-model="vaccination.applicationZone"
      label="Zona de aplicación"
      :options="applicationZoneOptions"
      placeholder="Seleccionar zona"
    />
    <BaseSelect v-model="vaccination.booster" label="Refuerzo" :options="yesNoOptions" />
    <BaseInput v-model="vaccination.nextDoseDate" label="Fecha de próxima dosis" type="date" />
  </section>
</template>
