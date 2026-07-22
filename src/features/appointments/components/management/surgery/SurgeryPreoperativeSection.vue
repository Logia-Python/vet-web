<script setup lang="ts">
import BaseInput from '@/shared/components/ui/BaseInput.vue'
import BaseSelect from '@/shared/components/ui/BaseSelect.vue'
import { surgicalRiskOptions, yesNoOptions } from '../../../procedureManagement'
import type { SurgeryProcedure } from '../../../types'

const surgery = defineModel<SurgeryProcedure>({ required: true })
</script>

<template>
  <div class="grid gap-3 md:grid-cols-2">
    <h4 class="text-label text-content-muted md:col-span-2">Información preoperatoria</h4>
    <BaseInput v-model="surgery.surgicalProcedure" label="Procedimiento quirúrgico" />
    <BaseInput v-model="surgery.associatedDiagnosis" label="Diagnóstico asociado" />
    <BaseSelect
      v-model="surgery.riskLevel"
      label="Nivel de riesgo"
      :options="surgicalRiskOptions"
      placeholder="Seleccionar"
    />
    <BaseSelect
      v-model="surgery.fastingConfirmed"
      label="Ayuno confirmado"
      :options="yesNoOptions"
      placeholder="Seleccionar"
    />
    <BaseSelect
      v-model="surgery.preSurgicalExamsReviewed"
      label="Exámenes prequirúrgicos revisados"
      :options="yesNoOptions"
      placeholder="Seleccionar"
    />
    <BaseSelect
      v-model="surgery.consentSigned"
      label="Consentimiento firmado"
      :options="yesNoOptions"
      placeholder="Seleccionar"
    />
    <div class="flex flex-col gap-1.5 md:col-span-2">
      <label class="text-label text-content">Observaciones preoperatorias</label>
      <textarea
        v-model="surgery.preoperativeObservations"
        rows="2"
        class="w-full rounded-md border border-border bg-surface px-3 py-2 text-body-md text-content focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-600"
      />
    </div>
  </div>
</template>
