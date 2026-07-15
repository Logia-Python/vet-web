<script setup lang="ts">
import BaseBadge from '@/shared/components/ui/BaseBadge.vue'
import type { Medication } from '../types'

interface Props {
  medications: Medication[]
}

defineProps<Props>()
</script>

<template>
  <div class="flex flex-col gap-3">
    <div v-if="medications.length === 0" class="pet-medications-empty">
      Sin medicamentos registrados
    </div>

    <div v-for="med in medications" :key="med.id" class="pet-medication-card">
      <div class="pet-medication-card__content">
        <div class="flex items-center gap-2">
          <p class="pet-medication-card__title">{{ med.name }}</p>
          <BaseBadge :variant="med.active ? 'success' : 'default'">
            {{ med.active ? 'Activo' : 'Finalizado' }}
          </BaseBadge>
        </div>
        <p class="pet-medication-card__meta">{{ med.dose }} — {{ med.frequency }}</p>
        <p class="pet-medication-card__meta">
          Desde {{ new Date(med.startDate).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }) }}
          <template v-if="med.endDate">
            hasta {{ new Date(med.endDate).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }) }}
          </template>
          <template v-else>
            · continuo
          </template>
        </p>
      </div>
    </div>
  </div>
</template>
