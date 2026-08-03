<script setup lang="ts">
import { ref, watch } from 'vue'
import BaseModal from '@/shared/components/ui/BaseModal.vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseInput from '@/shared/components/ui/BaseInput.vue'
import type { InventoryItem } from '../types'

interface Props {
  modelValue: boolean
  item: InventoryItem | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: [id: string, quantity: number, notes: string]
}>()

const quantity = ref(1)
const notes = ref('')
const error = ref('')

watch(() => [props.item, props.modelValue], () => {
  quantity.value = 1
  notes.value = ''
  error.value = ''
})

function handleConfirm() {
  if (!props.item) return
  if (quantity.value <= 0) {
    error.value = 'La cantidad debe ser mayor a 0'
    return
  }
  if (quantity.value > props.item.currentStock) {
    error.value = `No puedes usar más de ${props.item.currentStock} ${props.item.unit}`
    return
  }
  emit('confirm', props.item.id, quantity.value, notes.value)
  emit('update:modelValue', false)
}

function handleClose() {
  emit('update:modelValue', false)
}
</script>

<template>
  <BaseModal :model-value="modelValue" title="Registrar uso" size="md" @update:model-value="emit('update:modelValue', $event)">
    <div class="flex flex-col gap-4">
      <div v-if="item" class="rounded-lg border border-border bg-surface-muted px-4 py-3">
        <p class="text-body-sm text-content-muted">Producto</p>
        <p class="text-body-md font-semibold text-content">{{ item.name }}</p>
        <p class="text-body-sm text-content-muted">
          Stock actual: <span class="font-semibold text-content">{{ item.currentStock }} {{ item.unit }}</span>
        </p>
      </div>

      <BaseInput
        v-model="quantity"
        label="Cantidad usada"
        type="number"
        min="1"
        :max="item?.currentStock"
        :error="error"
      />
      <BaseInput v-model="notes" label="Notas (opcional)" placeholder="Ej: aplicado a Luna, cirugía..." />
    </div>

    <template #footer>
      <BaseButton variant="secondary" @click="handleClose">Cancelar</BaseButton>
      <BaseButton variant="primary" :disabled="!item" @click="handleConfirm">Registrar uso</BaseButton>
    </template>
  </BaseModal>
</template>
