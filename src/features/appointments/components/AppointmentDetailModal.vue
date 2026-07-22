<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import BaseBadge from '@/shared/components/ui/BaseBadge.vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseModal from '@/shared/components/ui/BaseModal.vue'
import {
  APPOINTMENT_STATUS_BADGE_VARIANT,
  APPOINTMENT_STATUS_LABEL,
  APPOINTMENT_TYPE_LABEL,
  canModifyAppointment,
} from '../display'
import { createDate } from '../calendar'
import type { Appointment } from '../types'

interface Props {
  modelValue: boolean
  appointment: Appointment | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  edit: [appointment: Appointment]
  cancel: [appointment: Appointment]
  manage: [appointment: Appointment]
  rescheduleNew: [appointment: Appointment]
}>()

const canModify = computed(() => {
  if (!props.appointment) return false
  return canModifyAppointment(props.appointment)
})

const canScheduleAgain = computed(() => {
  if (!props.appointment) return false
  return props.appointment.status === 'completed' || props.appointment.status === 'cancelled'
})

const canManage = computed(() => {
  if (!props.appointment) return false
  return props.appointment.status === 'scheduled' || props.appointment.status === 'in-progress'
})

const formattedDate = computed(() => {
  if (!props.appointment) return ''

  return createDate(props.appointment.date).toLocaleDateString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
})

const petRoute = computed(() => {
  if (!props.appointment) return { name: 'pets' }

  return {
    name: 'pets',
    query: { petId: props.appointment.petId },
  }
})

function close() {
  emit('update:modelValue', false)
}
</script>

<template>
  <BaseModal
    :model-value="modelValue"
    title="Detalle de cita"
    size="lg"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <div v-if="appointment" class="flex flex-col gap-5">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <RouterLink
            v-if="appointment.petId"
            :to="petRoute"
            class="text-heading-md text-content underline-offset-4 transition-colors hover:text-primary-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
            @click="close"
          >
            {{ appointment.petName }}
          </RouterLink>
          <p v-else class="text-heading-md text-content">{{ appointment.petName }}</p>
          <p class="text-body-md text-content-muted">{{ appointment.ownerName }}</p>
        </div>

        <BaseBadge :variant="APPOINTMENT_STATUS_BADGE_VARIANT[appointment.status]">
          {{ APPOINTMENT_STATUS_LABEL[appointment.status] }}
        </BaseBadge>
      </div>

      <div class="grid gap-3 sm:grid-cols-2">
        <div class="rounded-lg border border-border bg-zinc-50 p-3">
          <p class="text-label text-content-muted">Fecha</p>
          <p class="text-body-md font-medium capitalize text-content">{{ formattedDate }}</p>
        </div>

        <div class="rounded-lg border border-border bg-zinc-50 p-3">
          <p class="text-label text-content-muted">Horario</p>
          <p class="text-body-md font-medium text-content">
            {{ appointment.startTime }} - {{ appointment.endTime }}
          </p>
        </div>

        <div class="rounded-lg border border-border bg-zinc-50 p-3">
          <p class="text-label text-content-muted">Veterinario</p>
          <p class="text-body-md font-medium text-content">{{ appointment.vetName }}</p>
        </div>

        <div class="rounded-lg border border-border bg-zinc-50 p-3">
          <p class="text-label text-content-muted">Tipo</p>
          <p class="text-body-md font-medium text-content">
            {{ APPOINTMENT_TYPE_LABEL[appointment.type] }}
          </p>
        </div>

        <div class="rounded-lg border border-border bg-zinc-50 p-3">
          <p class="text-label text-content-muted">Telefono</p>
          <p class="text-body-md font-medium text-content">{{ appointment.ownerPhone }}</p>
        </div>

        <div class="rounded-lg border border-border bg-zinc-50 p-3">
          <p class="text-label text-content-muted">ID</p>
          <p class="text-body-md font-medium text-content">{{ appointment.id }}</p>
        </div>
      </div>

      <div v-if="appointment.notes" class="rounded-lg border border-border p-3">
        <p class="text-label text-content-muted">Notas</p>
        <p class="text-body-md text-content">{{ appointment.notes }}</p>
      </div>

      <p v-if="!canModify" class="rounded-lg bg-zinc-50 px-3 py-2 text-body-sm text-content-muted">
        Esta cita ya esta {{ APPOINTMENT_STATUS_LABEL[appointment.status].toLowerCase() }} y no
        puede editarse ni cancelarse.
      </p>
    </div>

    <template #footer>
      <BaseButton variant="secondary" @click="close">Cerrar</BaseButton>
      <BaseButton
        v-if="appointment && canModify"
        variant="secondary"
        @click="emit('edit', appointment)"
      >
        Editar
      </BaseButton>
      <BaseButton
        v-if="appointment && canManage"
        variant="primary"
        @click="emit('manage', appointment)"
      >
        Gestionar cita
      </BaseButton>
      <BaseButton
        v-if="appointment && canModify"
        variant="danger"
        @click="emit('cancel', appointment)"
      >
        Cancelar cita
      </BaseButton>
      <BaseButton
        v-if="appointment && canScheduleAgain"
        variant="primary"
        @click="emit('rescheduleNew', appointment)"
      >
        Programar nuevamente
      </BaseButton>
    </template>
  </BaseModal>
</template>
