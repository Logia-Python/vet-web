<script setup lang="ts">
import SurgeryPostoperativeSection from './surgery/SurgeryPostoperativeSection.vue'
import SurgeryPreoperativeSection from './surgery/SurgeryPreoperativeSection.vue'
import SurgeryProcedureRecordSection from './surgery/SurgeryProcedureRecordSection.vue'
import SurgeryTeamSection from './surgery/SurgeryTeamSection.vue'
import type { SurgeryProcedure } from '../../types'

interface Props {
  error?: string
}

withDefaults(defineProps<Props>(), {
  error: '',
})

const surgery = defineModel<SurgeryProcedure>({ required: true })
</script>

<template>
  <section class="flex flex-col gap-4 rounded-xl border border-border p-4">
    <div>
      <h3 class="text-heading-sm text-content">Cirugía</h3>
      <p v-if="error" class="mt-1 text-body-sm text-feedback-error">{{ error }}</p>
    </div>

    <SurgeryPreoperativeSection v-model="surgery" />
    <SurgeryTeamSection v-model="surgery" />
    <SurgeryProcedureRecordSection v-model="surgery" />
    <SurgeryPostoperativeSection v-model="surgery" />
  </section>
</template>
