<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import AppIcon from '@/shared/components/ui/AppIcon.vue'
import {
  APPOINTMENT_STATUS_CARD_CONFIG,
  APPOINTMENT_TYPE_LABEL,
  SERVICE_ICON_BY_TYPE,
  canModifyAppointment,
} from '../display'
import type { Appointment } from '../types'

interface Props {
  appointment: Appointment
  compact?: boolean
  draggable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  compact: false,
  draggable: true,
})

const emit = defineEmits<{
  select: [appointment: Appointment]
  dragStart: [appointment: Appointment, event: DragEvent]
}>()

const cfg = computed(() => APPOINTMENT_STATUS_CARD_CONFIG[props.appointment.status])
const serviceIcon = computed(() => SERVICE_ICON_BY_TYPE[props.appointment.type] ?? 'calendar')
const canDrag = computed(() => props.draggable && canModifyAppointment(props.appointment))
const petRoute = computed(() => ({
  name: 'pets',
  query: { petId: props.appointment.petId },
}))

function handleDragStart(event: DragEvent) {
  if (!canDrag.value) {
    event.preventDefault()
    return
  }

  event.dataTransfer?.setData('text/plain', props.appointment.id)
  event.dataTransfer?.setData('application/x-appointment-id', props.appointment.id)
  if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move'
  emit('dragStart', props.appointment, event)
}

function handleSelectFromKeyboard(event: KeyboardEvent) {
  if (event.target !== event.currentTarget) return
  emit('select', props.appointment)
}
</script>

<template>
  <article
    role="button"
    tabindex="0"
    :aria-label="`Ver detalle de cita de ${props.appointment.petName}`"
    :draggable="canDrag"
    :class="[
      'flex w-full items-center gap-3 rounded-xl text-left shadow-sm',
      'transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-1',
      props.compact ? 'px-2.5 py-2' : 'px-3.5 py-3',
      cfg.card,
      canDrag ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer',
      props.appointment.status === 'cancelled' && 'opacity-70',
    ]"
    @click="emit('select', props.appointment)"
    @keydown.enter="handleSelectFromKeyboard"
    @keydown.space.prevent="handleSelectFromKeyboard"
    @dragstart="handleDragStart"
  >
    <div :class="['flex size-8 shrink-0 items-center justify-center rounded-lg', cfg.icon]">
      <AppIcon :name="serviceIcon" size="sm" />
    </div>

    <div class="min-w-0 flex-1">
      <RouterLink
        v-if="props.appointment.petId"
        :to="petRoute"
        :class="[
          'inline-block max-w-full truncate text-body-sm font-medium leading-none underline-offset-2 hover:underline',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600',
          cfg.name,
        ]"
        @click.stop
        @keydown.stop
      >
        {{ props.appointment.petName }}
      </RouterLink>
      <p v-else :class="['truncate text-body-sm font-medium leading-none', cfg.name]">
        {{ props.appointment.petName }}
      </p>

      <div :class="['mt-1 flex min-w-0 items-center gap-2.5 text-body-sm', cfg.meta]">
        <span class="flex min-w-0 items-center gap-1">
          <AppIcon :name="serviceIcon" size="xs" class="shrink-0" />
          <span class="truncate">{{ APPOINTMENT_TYPE_LABEL[props.appointment.type] }}</span>
        </span>

        <span v-if="!props.compact" class="flex min-w-0 items-center gap-1">
          <AppIcon name="user" size="xs" class="shrink-0" />
          <span class="truncate">{{ props.appointment.vetName }}</span>
        </span>
      </div>
    </div>

    <span
      v-if="!props.compact"
      :class="[
        'ml-auto flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5',
        'text-body-sm font-medium',
        cfg.badge,
      ]"
    >
      <AppIcon :name="cfg.badgeIcon" size="xs" />
      {{ cfg.label }}
    </span>
  </article>
</template>
