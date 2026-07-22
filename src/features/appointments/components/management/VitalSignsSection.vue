<script setup lang="ts">
import AppIcon from '@/shared/components/ui/AppIcon.vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseInput from '@/shared/components/ui/BaseInput.vue'
import BaseSelect from '@/shared/components/ui/BaseSelect.vue'
import { createVitalSignsEntry, generalStatusOptions } from '../../procedureManagement'
import type { VitalSignsEntry } from '../../types'

const vitalSigns = defineModel<VitalSignsEntry[]>({ required: true })

function addEntry(): void {
  vitalSigns.value.push(createVitalSignsEntry())
}

function removeEntry(entryId: string): void {
  vitalSigns.value = vitalSigns.value.filter((entry) => entry.id !== entryId)
}
</script>

<template>
  <section class="flex flex-col gap-3">
    <div class="flex items-center justify-between gap-3">
      <h3 class="text-heading-sm text-content">Signos vitales</h3>
      <BaseButton size="sm" variant="secondary" @click="addEntry">
        <AppIcon name="plus" size="sm" />
        Agregar
      </BaseButton>
    </div>

    <div
      v-for="entry in vitalSigns"
      :key="entry.id"
      class="grid gap-3 rounded-xl border border-border p-3 md:grid-cols-3"
    >
      <BaseInput v-model="entry.weightKg" label="Peso" placeholder="kg" />
      <BaseInput v-model="entry.temperatureC" label="Temperatura" placeholder="°C" />
      <BaseInput v-model="entry.heartRate" label="Frecuencia cardiaca" placeholder="lpm" />
      <BaseInput
        v-model="entry.respiratoryRate"
        label="Frecuencia respiratoria"
        placeholder="rpm"
      />
      <BaseSelect
        v-model="entry.generalStatus"
        label="Estado general"
        :options="generalStatusOptions"
      />
      <div class="flex items-end justify-end">
        <BaseButton size="sm" variant="ghost" @click="removeEntry(entry.id)">
          <AppIcon name="trash-2" size="sm" />
          Eliminar
        </BaseButton>
      </div>
    </div>
  </section>
</template>
