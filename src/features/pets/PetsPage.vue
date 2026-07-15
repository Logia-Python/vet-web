<script setup lang="ts">
import AppIcon from '@/shared/components/ui/AppIcon.vue'
import PetListItem from './components/PetListItem.vue'
import PetDetail from './components/PetDetail.vue'
import { usePetsStore } from './store'

const store = usePetsStore()
</script>

<template>
  <div class="pet-shell">
    <!-- Left panel: pet list -->
    <div class="pet-list">
      <!-- Search -->
      <div class="pet-list__search">
        <div class="pet-list__search-wrap">
          <div class="pet-list__search-icon">
            <AppIcon name="search" size="sm" />
          </div>
          <input
            v-model="store.searchQuery"
            type="text"
            placeholder="Buscar paciente..."
            class="pet-list__search-input"
          />
        </div>
      </div>

      <!-- List header -->
      <div class="pet-list__header">
        <p class="pet-list__count">
          {{ store.filteredPets.length }} pacientes
        </p>
      </div>

      <!-- Pet list -->
      <div class="pet-list__items">
        <PetListItem
          v-for="pet in store.filteredPets"
          :key="pet.id"
          :pet="pet"
          :is-selected="store.selectedPetId === pet.id"
          @select="store.selectedPetId = $event"
        />

        <div v-if="store.filteredPets.length === 0" class="pet-list__empty">
          Sin resultados
        </div>
      </div>
    </div>

    <!-- Right panel: detail -->
    <div class="pet-detail">
      <PetDetail v-if="store.selectedPet" :pet="store.selectedPet" />

      <div v-else class="pet-detail__empty">
        <div class="pet-detail__empty-icon">🐾</div>
        <p class="pet-detail__empty-title">Selecciona un paciente</p>
        <p class="pet-detail__empty-copy">Elige un paciente de la lista para ver su ficha clínica</p>
      </div>
    </div>
  </div>
</template>
