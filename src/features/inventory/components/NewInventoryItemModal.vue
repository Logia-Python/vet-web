<script setup lang="ts">
import { ref } from 'vue'
import BaseModal from '@/shared/components/ui/BaseModal.vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseInput from '@/shared/components/ui/BaseInput.vue'
import BaseSelect from '@/shared/components/ui/BaseSelect.vue'
import type { InventoryCategory, InventoryStatus } from '../types'

interface Props {
  modelValue: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: [form: NewInventoryItemForm]
}>()

interface NewInventoryItemForm {
  name: string
  category: InventoryCategory | 'medicamento'
  sku: string
  currentStock: number
  minStock: number
  unit: string
  status: InventoryStatus | 'disponible'
  expiryDate: string
}

const form = ref<NewInventoryItemForm>({
  name: '',
  category: 'medicamento',
  sku: '',
  currentStock: 0,
  minStock: 0,
  unit: 'unidades',
  status: 'disponible',
  expiryDate: '',
})

const categoryOptions = [
  { value: 'medicamento', label: 'Medicamento' },
  { value: 'vacuna', label: 'Vacuna' },
  { value: 'insumo', label: 'Insumo' },
  { value: 'alimento', label: 'Alimento' },
  { value: 'equipo', label: 'Equipo' },
]

const statusOptions = [
  { value: 'disponible', label: 'Disponible' },
  { value: 'stock-bajo', label: 'Stock bajo' },
  { value: 'agotado', label: 'Agotado' },
]

function resetForm() {
  form.value = {
    name: '',
    category: 'medicamento',
    sku: '',
    currentStock: 0,
    minStock: 0,
    unit: 'unidades',
    status: 'disponible',
    expiryDate: '',
  }
}

function handleConfirm() {
  emit('confirm', { ...form.value })
  resetForm()
  emit('update:modelValue', false)
}

function handleClose() {
  resetForm()
  emit('update:modelValue', false)
}
</script>

<template>
  <BaseModal :model-value="modelValue" title="Agregar item" size="lg" @update:model-value="emit('update:modelValue', $event)">
    <form class="grid grid-cols-2 gap-4" @submit.prevent="handleConfirm">
      <BaseInput v-model="form.name" label="Producto" placeholder="Ej: Amoxicilina 500mg" />
      <BaseInput v-model="form.sku" label="SKU" placeholder="Ej: MED-006" />
      <BaseSelect v-model="form.category" label="Categoría" :options="categoryOptions" />
      <BaseSelect v-model="form.status" label="Estado" :options="statusOptions" />
      <BaseInput v-model="form.currentStock" label="Stock actual" type="number" />
      <BaseInput v-model="form.minStock" label="Stock mínimo" type="number" />
      <BaseInput v-model="form.unit" label="Unidad" placeholder="Ej: cápsulas" />
      <BaseInput v-model="form.expiryDate" label="Vencimiento" type="date" />
    </form>

    <template #footer>
      <BaseButton variant="secondary" @click="handleClose">Cancelar</BaseButton>
      <BaseButton variant="primary" @click="handleConfirm">Agregar item</BaseButton>
    </template>
  </BaseModal>
</template>
