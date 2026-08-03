<script setup lang="ts">
import { ref, watch } from 'vue'
import BaseModal from '@/shared/components/ui/BaseModal.vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseInput from '@/shared/components/ui/BaseInput.vue'
import BaseSelect from '@/shared/components/ui/BaseSelect.vue'
import type { InventoryCategory, InventoryItem } from '../types'

interface Props {
  modelValue: boolean
  editItem?: InventoryItem | null
}

const props = withDefaults(defineProps<Props>(), {
  editItem: null,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: [form: NewInventoryItemForm]
  update: [id: string, form: NewInventoryItemForm]
}>()

interface NewInventoryItemForm {
  name: string
  category: InventoryCategory | 'medicamento'
  sku: string
  currentStock: number
  minStock: number
  unit: string
  expiryDate: string
}

const form = ref<NewInventoryItemForm>({
  name: '',
  category: 'medicamento',
  sku: '',
  currentStock: 0,
  minStock: 0,
  unit: 'unidades',
  expiryDate: '',
})

const categoryOptions = [
  { value: 'medicamento', label: 'Medicamento' },
  { value: 'vacuna', label: 'Vacuna' },
  { value: 'insumo', label: 'Insumo' },
  { value: 'alimento', label: 'Alimento' },
  { value: 'equipo', label: 'Equipo' },
]

function resetForm() {
  form.value = {
    name: '',
    category: 'medicamento',
    sku: '',
    currentStock: 0,
    minStock: 0,
    unit: 'unidades',
    expiryDate: '',
  }
}

function handleConfirm() {
  if (props.editItem) {
    emit('update', props.editItem.id, { ...form.value })
  } else {
    emit('confirm', { ...form.value })
  }
  resetForm()
  emit('update:modelValue', false)
}

function handleClose() {
  resetForm()
  emit('update:modelValue', false)
}

watch(() => props.editItem, (item) => {
  if (item) {
    form.value = {
      name: item.name,
      category: item.category,
      sku: item.sku,
      currentStock: item.currentStock,
      minStock: item.minStock,
      unit: item.unit,
      expiryDate: item.expiryDate || '',
    }
  }
})
</script>

<template>
  <BaseModal :model-value="modelValue" :title="editItem ? 'Editar item' : 'Agregar item'" size="lg" @update:model-value="emit('update:modelValue', $event)">
    <form class="ui-form-grid" @submit.prevent="handleConfirm">
      <BaseInput v-model="form.name" label="Producto" placeholder="Ej: Amoxicilina 500mg" />
      <BaseInput v-model="form.sku" label="SKU" placeholder="Ej: MED-006" />
      <BaseSelect v-model="form.category" label="Categoría" :options="categoryOptions" />
      <BaseInput v-model="form.currentStock" label="Stock actual" type="number" />
      <BaseInput v-model="form.minStock" label="Stock mínimo" type="number" />
      <BaseInput v-model="form.unit" label="Unidad" placeholder="Ej: cápsulas" />
      <BaseInput v-model="form.expiryDate" label="Vencimiento" type="date" />
    </form>

    <template #footer>
      <BaseButton variant="secondary" @click="handleClose">Cancelar</BaseButton>
      <BaseButton variant="primary" @click="handleConfirm">{{ editItem ? 'Guardar cambios' : 'Agregar item' }}</BaseButton>
    </template>
  </BaseModal>
</template>
