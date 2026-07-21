<script setup lang="ts">
import { watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from '@/shared/components/ui/AppIcon.vue'
import PetListItem from './components/PetListItem.vue'
import PetDetail from './components/PetDetail.vue'
import { usePetsStore } from './store'

const store = usePetsStore()
const route = useRoute()
const router = useRouter()

watch(
  () => route.query.petId,
  (value) => {
    const petId = typeof value === 'string' ? value : null
    if (!petId) return

    const petExists = store.pets.some((pet) => pet.id === petId)
    if (petExists) store.selectedPetId = petId
  },
  { immediate: true },
)

function handleSelectPet(petId: string): void {
  store.selectedPetId = petId
  void router.replace({ name: 'pets', query: { ...route.query, petId } })
}
</script>

<template>
  <div
    class="flex gap-0 overflow-hidden rounded-xl border border-border bg-surface shadow-sm"
    style="height: calc(100vh - 7rem)"
  >
    <!-- Left panel: pet list -->
    <div class="flex w-80 shrink-0 flex-col border-r border-border">
      <!-- Search -->
      <div class="border-b border-border p-4">
        <div class="relative">
          <div
            class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-content-muted"
          >
            <AppIcon name="search" size="sm" />
          </div>
          <input
            v-model="store.searchQuery"
            type="text"
            placeholder="Buscar paciente..."
            class="h-9 w-full rounded-md border border-border bg-zinc-50 pl-9 pr-3 text-body-md text-content placeholder:text-content-muted focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-600"
          />
        </div>
      </div>

      <!-- List header -->
      <div class="flex items-center justify-between px-4 py-3">
        <p class="text-body-sm text-content-muted">{{ store.filteredPets.length }} pacientes</p>
      </div>

      <!-- Pet list -->
      <div class="flex-1 divide-y divide-border overflow-y-auto">
        <PetListItem
          v-for="pet in store.filteredPets"
          :key="pet.id"
          :pet="pet"
          :is-selected="store.selectedPetId === pet.id"
          @select="handleSelectPet"
        />

        <div
          v-if="store.filteredPets.length === 0"
          class="p-6 text-center text-body-md text-content-muted"
        >
          Sin resultados
        </div>
      </div>
    </div>

    <!-- Right panel: detail -->
    <div class="flex flex-1 flex-col overflow-y-auto p-6">
      <PetDetail v-if="store.selectedPet" :pet="store.selectedPet" />

      <div v-else class="flex flex-1 flex-col items-center justify-center gap-3 text-center">
        <div class="text-5xl">🐾</div>
        <p class="text-heading-sm text-content">Selecciona un paciente</p>
        <p class="text-body-md text-content-muted">
          Elige un paciente de la lista para ver su ficha clínica
        </p>
      </div>
    </div>
  </div>
</template>
