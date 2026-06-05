<script setup lang="ts">
import { ref, computed } from 'vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseBadge from '@/shared/components/ui/BaseBadge.vue'
import BaseTabs from '@/shared/components/ui/BaseTabs.vue'
import BaseCard from '@/shared/components/ui/BaseCard.vue'
import PetMedicalHistory from './PetMedicalHistory.vue'
import PetMedications from './PetMedications.vue'
import { usePetsStore } from '../store'
import type { Pet } from '../types'

interface Props {
  pet: Pet
}

const props = defineProps<Props>()
const store = usePetsStore()

const activeTab = ref('historia')

const tabs = [
  { key: 'historia',     label: 'Historia' },
  { key: 'hospital',     label: 'Hospital' },
  { key: 'medicamentos', label: 'Medicamentos' },
  { key: 'facturacion',  label: 'Facturación' },
]

const records = computed(() => store.getRecordsForPet(props.pet.id))
const medications = computed(() => store.getMedicationsForPet(props.pet.id))

const speciesEmoji: Record<Pet['species'], string> = {
  perro:  '🐕',
  gato:   '🐈',
  conejo: '🐇',
  ave:    '🦜',
  otro:   '🐾',
}

const ageText = computed(() => {
  const birth = new Date(props.pet.birthDate)
  const now = new Date()
  const years = now.getFullYear() - birth.getFullYear()
  const months = now.getMonth() - birth.getMonth()
  const totalMonths = years * 12 + months
  if (totalMonths < 12) return `${totalMonths} meses`
  const y = Math.floor(totalMonths / 12)
  const m = totalMonths % 12
  return m > 0 ? `${y} años ${m} m` : `${y} años`
})

const hospitalizationVariant = computed((): 'warning' | 'success' | 'error' | 'default' => {
  if (!props.pet.isHospitalized) return 'default'
  return props.pet.hospitalizationStatus === 'critical' ? 'error'
    : props.pet.hospitalizationStatus === 'stable' ? 'success'
    : 'warning'
})

const hospitalizationLabel = computed(() => {
  if (!props.pet.isHospitalized) return null
  return props.pet.hospitalizationStatus === 'critical' ? 'Crítico'
    : props.pet.hospitalizationStatus === 'stable' ? 'Estable'
    : 'Observación'
})
</script>

<template>
  <div class="flex flex-col gap-6">
    <!-- Pet header -->
    <div class="flex items-start gap-4">
      <div class="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-4xl shadow-sm">
        {{ speciesEmoji[pet.species] }}
      </div>

      <div class="flex flex-1 flex-col gap-1">
        <div class="flex items-center gap-3 flex-wrap">
          <h2 class="text-heading-lg text-content">{{ pet.name }}</h2>
          <BaseBadge v-if="pet.isHospitalized" :variant="hospitalizationVariant">
            {{ hospitalizationLabel }}
          </BaseBadge>
        </div>
        <p class="text-body-md text-content-muted">{{ pet.breed }} · {{ pet.species }}</p>
        <p class="text-body-sm text-content-muted">{{ ageText }} · {{ pet.weightKg }} kg · {{ pet.sex }}</p>
      </div>

      <div class="flex gap-2">
        <BaseButton variant="secondary" size="sm">Editar</BaseButton>
        <BaseButton variant="primary" size="sm">Nueva consulta</BaseButton>
      </div>
    </div>

    <!-- Owner info -->
    <div class="rounded-xl border border-border bg-zinc-50 px-4 py-3">
      <p class="text-body-sm text-content-muted">Propietario</p>
      <p class="text-body-md font-medium text-content">{{ pet.ownerName }}</p>
      <p class="text-body-sm text-content-muted">{{ pet.ownerPhone }} · {{ pet.ownerEmail }}</p>
    </div>

    <!-- Tabs -->
    <BaseTabs v-model="activeTab" :tabs="tabs">
      <template #default="{ active }">
        <div v-if="active === 'historia'">
          <PetMedicalHistory :records="records" />
        </div>

        <div v-else-if="active === 'medicamentos'">
          <PetMedications :medications="medications" />
        </div>

        <div v-else>
          <BaseCard padding="md">
            <div class="py-8 text-center">
              <p class="text-body-lg text-content-muted">Próximamente</p>
              <p class="text-body-sm text-content-muted">Esta sección está en desarrollo</p>
            </div>
          </BaseCard>
        </div>
      </template>
    </BaseTabs>
  </div>
</template>
