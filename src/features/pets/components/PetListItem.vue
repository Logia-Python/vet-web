<script setup lang="ts">
import BaseBadge from '@/shared/components/ui/BaseBadge.vue'
import type { Pet } from '../types'

interface Props {
  pet: Pet
  isSelected: boolean
}

defineProps<Props>()

const emit = defineEmits<{ select: [id: string] }>()

const speciesEmoji: Record<Pet['species'], string> = {
  perro:  '🐕',
  gato:   '🐈',
  conejo: '🐇',
  ave:    '🦜',
  otro:   '🐾',
}
</script>

<template>
  <button
    :class="['pet-list-item', isSelected ? 'pet-list-item--selected' : '']"
    @click="emit('select', pet.id)"
  >
    <!-- Avatar -->
    <div :class="['pet-list-item__avatar', isSelected ? 'pet-list-item__avatar--selected' : '']">
      {{ speciesEmoji[pet.species] }}
    </div>

    <!-- Info -->
    <div class="pet-list-item__info">
      <div class="pet-list-item__header">
        <p class="pet-list-item__name">{{ pet.name }}</p>
        <BaseBadge v-if="pet.isHospitalized" variant="warning">Hosp.</BaseBadge>
      </div>
      <p class="pet-list-item__meta">{{ pet.breed }} · {{ pet.ownerName }}</p>
    </div>
  </button>
</template>
