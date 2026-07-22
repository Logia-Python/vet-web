<script setup lang="ts">
import BaseInput from '@/shared/components/ui/BaseInput.vue'
import BaseSelect from '@/shared/components/ui/BaseSelect.vue'
import { APPOINTMENT_TYPE_LABEL } from '../../display'
import { vetOptions } from '../../procedureManagement'
import type { Appointment, AppointmentProcedureManagement } from '../../types'

interface Props {
  appointment: Appointment
}

defineProps<Props>()

const form = defineModel<AppointmentProcedureManagement>({ required: true })
</script>

<template>
  <section class="grid gap-3 rounded-xl border border-border bg-zinc-50 p-4 md:grid-cols-2">
    <BaseInput :model-value="appointment.petName" label="Paciente" disabled />
    <BaseInput :model-value="appointment.ownerName" label="Propietario" disabled />
    <BaseSelect
      v-model="form.responsibleVet"
      label="Veterinario responsable"
      :options="vetOptions"
    />
    <BaseInput
      v-model="form.attentionDateTime"
      label="Fecha y hora de atención"
      type="datetime-local"
    />
    <div class="md:col-span-2">
      <BaseInput
        :model-value="APPOINTMENT_TYPE_LABEL[appointment.type]"
        label="Motivo de consulta"
        disabled
      />
    </div>
  </section>

  <section class="flex flex-col gap-2">
    <label class="text-label text-content">Motivo detallado de la consulta</label>
    <textarea
      v-model="form.detailedReason"
      rows="3"
      class="w-full rounded-md border border-border bg-surface px-3 py-2 text-body-md text-content placeholder:text-content-muted focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-600"
      placeholder="Describe el motivo detallado de la atención."
    />
  </section>
</template>
