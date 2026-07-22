<script setup lang="ts">
import BaseSelect from '@/shared/components/ui/BaseSelect.vue'
import { anesthesiaOptions, surgicalStaffOptions, vetOptions } from '../../../procedureManagement'
import type { SurgeryProcedure } from '../../../types'

const surgery = defineModel<SurgeryProcedure>({ required: true })
</script>

<template>
  <div class="grid gap-3 md:grid-cols-2">
    <h4 class="text-label text-content-muted md:col-span-2">Equipo quirúrgico</h4>
    <BaseSelect
      v-model="surgery.mainSurgeon"
      label="Cirujano principal"
      :options="vetOptions"
      placeholder="Seleccionar"
    />
    <BaseSelect
      v-model="surgery.anesthesiologist"
      label="Anestesiólogo"
      :options="vetOptions"
      placeholder="Seleccionar"
    />
    <fieldset class="flex flex-col gap-2">
      <legend class="text-label text-content">Auxiliares</legend>
      <label
        v-for="option in surgicalStaffOptions"
        :key="option"
        class="flex items-center gap-2 text-body-sm text-content"
      >
        <input v-model="surgery.assistants" type="checkbox" :value="option" />
        {{ option }}
      </label>
    </fieldset>
    <BaseSelect
      v-model="surgery.anesthesiaType"
      label="Tipo de anestesia"
      :options="anesthesiaOptions"
      placeholder="Seleccionar"
    />
  </div>
</template>
