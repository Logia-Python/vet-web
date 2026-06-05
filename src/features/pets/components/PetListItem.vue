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
    :class="[
      'flex w-full items-center gap-3 px-4 py-3 text-left transition-colors',
      isSelected
        ? 'border-l-2 border-primary-600 bg-primary-50'
        : 'border-l-2 border-transparent hover:bg-zinc-50',
    ]"
    @click="emit('select', pet.id)"
  >
    <!-- Avatar -->
    <div
      :class="[
        'flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl',
        isSelected ? 'bg-primary-100' : 'bg-surface-subtle',
      ]"
    >
      {{ speciesEmoji[pet.species] }}
    </div>

    <!-- Info -->
    <div class="flex min-w-0 flex-1 flex-col gap-0.5">
      <div class="flex items-center gap-2">
        <p class="truncate text-body-md font-medium text-content">{{ pet.name }}</p>
        <BaseBadge v-if="pet.isHospitalized" variant="warning">Hosp.</BaseBadge>
      </div>
      <p class="truncate text-body-sm text-content-muted">{{ pet.breed }} · {{ pet.ownerName }}</p>
    </div>
  </button>
</template>
