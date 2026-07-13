<script setup lang="ts">
import { ref, computed } from 'vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseBadge from '@/shared/components/ui/BaseBadge.vue'
import BaseSelect from '@/shared/components/ui/BaseSelect.vue'
import BaseTable from '@/shared/components/ui/BaseTable.vue'
import AppIcon from '@/shared/components/ui/AppIcon.vue'
import StatCard from '@/features/dashboard/components/StatCard.vue'
import NewInventoryItemModal from './components/NewInventoryItemModal.vue'
import { useInventoryStore } from './store'
import type { InventoryCategory, InventoryStatus } from './types'

const store = useInventoryStore()
const showAddItemModal = ref(false)

interface NewInventoryItemForm {
  name: string
  category: InventoryCategory
  sku: string
  currentStock: number
  minStock: number
  unit: string
  status: InventoryStatus
  expiryDate: string
}

function handleAddItem(form: NewInventoryItemForm) {
  store.addItem({
    name: form.name,
    category: form.category,
    sku: form.sku,
    currentStock: form.currentStock,
    minStock: form.minStock,
    unit: form.unit,
    status: form.status,
    expiryDate: form.expiryDate || null,
  })
}

const tableHeaders = ['Producto', 'Categoría', 'Stock', 'Estado', 'Vencimiento', '']

const categoryOptions = [
  { value: 'all',         label: 'Todas las categorías' },
  { value: 'medicamento', label: 'Medicamentos' },
  { value: 'vacuna',      label: 'Vacunas' },
  { value: 'insumo',      label: 'Insumos' },
  { value: 'alimento',    label: 'Alimentos' },
  { value: 'equipo',      label: 'Equipos' },
]

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info'

const statusVariant: Record<string, BadgeVariant> = {
  disponible: 'success',
  'stock-bajo': 'warning',
  agotado: 'error',
}

const statusLabel: Record<string, string> = {
  disponible: 'Disponible',
  'stock-bajo': 'Stock bajo',
  agotado: 'Agotado',
}

const categoryLabel: Record<InventoryCategory, string> = {
  medicamento: 'Medicamento',
  vacuna:      'Vacuna',
  insumo:      'Insumo',
  alimento:    'Alimento',
  equipo:      'Equipo',
}

const summaryStats = computed(() => [
  { label: 'Total items',  value: store.totalItems,      icon: 'package',       variant: 'default' as const },
  { label: 'Disponibles',  value: store.availableCount,  icon: 'check-circle',  variant: 'success' as const },
  { label: 'Stock bajo',   value: store.lowStockCount,   icon: 'alert-triangle', variant: 'warning' as const },
  { label: 'Agotados',     value: store.outOfStockCount, icon: 'alert-circle',  variant: 'error' as const },
])
</script>

<template>
  <div class="flex flex-col gap-6">
    <!-- Summary stats -->
    <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <StatCard
        v-for="stat in summaryStats"
        :key="stat.label"
        :label="stat.label"
        :value="stat.value"
        :icon="stat.icon"
        :variant="stat.variant"
      />
    </div>

    <!-- Filter + actions row -->
    <div class="flex flex-wrap items-end gap-3">
      <!-- Search -->
      <div class="relative min-w-48 flex-1">
        <div class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-content-muted">
          <AppIcon name="search" size="sm" />
        </div>
        <input
          v-model="store.searchQuery"
          type="text"
          placeholder="Buscar producto o SKU..."
          class="h-10 w-full rounded-md border border-border bg-surface pl-9 pr-3 text-body-md text-content placeholder:text-content-muted focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-600"
        />
      </div>

      <!-- Category filter -->
      <div class="w-56">
        <BaseSelect
          :model-value="store.selectedCategory"
          :options="categoryOptions"
          @update:model-value="store.selectedCategory = $event as InventoryCategory | 'all'"
        />
      </div>

      <BaseButton variant="primary" @click="showAddItemModal = true">
        <AppIcon name="plus" size="sm" />
        Agregar item
      </BaseButton>
    </div>

    <NewInventoryItemModal
      :model-value="showAddItemModal"
      @update:model-value="showAddItemModal = $event"
      @confirm="handleAddItem"
    />

    <!-- Table -->
    <BaseTable :headers="tableHeaders">
      <tr
        v-for="item in store.filteredItems"
        :key="item.id"
        class="hover:bg-zinc-50"
      >
        <!-- Name + SKU -->
        <td class="px-4 py-3">
          <p class="text-body-md font-medium text-content">{{ item.name }}</p>
          <p class="text-body-sm text-content-muted">{{ item.sku }}</p>
        </td>

        <!-- Category -->
        <td class="px-4 py-3">
          <BaseBadge variant="default">{{ categoryLabel[item.category] }}</BaseBadge>
        </td>

        <!-- Stock -->
        <td class="px-4 py-3">
          <p class="text-body-md text-content">
            {{ item.currentStock }} <span class="text-content-muted">/ {{ item.minStock }} min</span>
          </p>
          <p class="text-body-sm text-content-muted">{{ item.unit }}</p>
        </td>

        <!-- Status -->
        <td class="px-4 py-3">
          <BaseBadge :variant="statusVariant[item.status]">
            {{ statusLabel[item.status] }}
          </BaseBadge>
        </td>

        <!-- Expiry -->
        <td class="px-4 py-3">
          <p v-if="item.expiryDate" class="text-body-sm text-content">
            {{ new Date(item.expiryDate).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' }) }}
          </p>
          <p v-else class="text-body-sm text-content-muted">—</p>
        </td>

        <!-- Actions -->
        <td class="px-4 py-3">
          <div class="flex gap-2">
            <button
              class="rounded-md p-1.5 text-content-muted transition-colors hover:bg-zinc-50 hover:text-content"
              aria-label="Registrar uso"
              title="Registrar uso"
            >
              <AppIcon name="clipboard-list" size="sm" />
            </button>
            <button
              class="rounded-md p-1.5 text-content-muted transition-colors hover:bg-zinc-50 hover:text-content"
              aria-label="Editar"
              title="Editar"
            >
              <AppIcon name="edit" size="sm" />
            </button>
          </div>
        </td>
      </tr>

      <tr v-if="store.filteredItems.length === 0">
        <td colspan="6" class="px-4 py-12 text-center text-body-md text-content-muted">
          No se encontraron productos
        </td>
      </tr>
    </BaseTable>

    <!-- Results count -->
    <p class="text-body-sm text-content-muted">
      Mostrando {{ store.filteredItems.length }} de {{ store.totalItems }} productos
    </p>
  </div>
</template>
