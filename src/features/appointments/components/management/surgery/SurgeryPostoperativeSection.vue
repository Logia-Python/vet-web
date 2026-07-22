<script setup lang="ts">
import BaseInput from '@/shared/components/ui/BaseInput.vue'
import BaseSelect from '@/shared/components/ui/BaseSelect.vue'
import { generalStatusOptions, yesNoOptions } from '../../../procedureManagement'
import type { SurgeryProcedure } from '../../../types'

const surgery = defineModel<SurgeryProcedure>({ required: true })
</script>

<template>
  <div class="grid gap-3 md:grid-cols-2">
    <h4 class="text-label text-content-muted md:col-span-2">Posoperatorio</h4>
    <BaseSelect
      v-model="surgery.finalStatus"
      label="Estado al finalizar"
      :options="generalStatusOptions"
      placeholder="Seleccionar"
    />
    <BaseSelect
      v-model="surgery.requiresHospitalization"
      label="Requiere hospitalización"
      :options="yesNoOptions"
      placeholder="Seleccionar"
    />
    <div class="flex flex-col gap-1.5 md:col-span-2">
      <label class="text-label text-content">Tratamiento posoperatorio</label>
      <textarea
        v-model="surgery.postoperativeTreatment"
        rows="2"
        class="w-full rounded-md border border-border bg-surface px-3 py-2 text-body-md text-content focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-600"
      />
    </div>
    <div class="flex flex-col gap-1.5 md:col-span-2">
      <label class="text-label text-content">Recomendaciones de cuidado</label>
      <textarea
        v-model="surgery.careRecommendations"
        rows="2"
        class="w-full rounded-md border border-border bg-surface px-3 py-2 text-body-md text-content focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-600"
      />
    </div>
    <BaseInput v-model="surgery.sutureRemovalDate" label="Fecha para retirar puntos" type="date" />
    <BaseInput v-model="surgery.nextControlDate" label="Próximo control" type="date" />
  </div>
</template>
