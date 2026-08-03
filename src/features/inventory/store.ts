import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { InventoryItem, InventoryCategory, InventoryStatus } from './types'

const MOCK_INVENTORY: InventoryItem[] = [
  {
    id: 'inv-001', name: 'Amoxicilina 500mg', category: 'medicamento', sku: 'MED-001',
    currentStock: 120, minStock: 50, unit: 'cápsulas', unitPrice: 850,
    supplier: 'Farmacol', lastRestocked: '2026-05-15', expiryDate: '2027-03-01', status: 'disponible',
  },
  {
    id: 'inv-002', name: 'Vacuna Anti-rábica', category: 'vacuna', sku: 'VAC-001',
    currentStock: 8, minStock: 20, unit: 'dosis', unitPrice: 28000,
    supplier: 'BioVet', lastRestocked: '2026-04-20', expiryDate: '2026-08-15', status: 'stock-bajo',
  },
  {
    id: 'inv-003', name: 'Catéter IV 22G', category: 'insumo', sku: 'INS-001',
    currentStock: 0, minStock: 30, unit: 'unidades', unitPrice: 3500,
    supplier: 'MedSupply', lastRestocked: '2026-03-10', expiryDate: null, status: 'agotado',
  },
  {
    id: 'inv-004', name: 'Triple Felina', category: 'vacuna', sku: 'VAC-002',
    currentStock: 45, minStock: 20, unit: 'dosis', unitPrice: 32000,
    supplier: 'BioVet', lastRestocked: '2026-05-01', expiryDate: '2026-10-30', status: 'disponible',
  },
  {
    id: 'inv-005', name: 'Enrofloxacina 5%', category: 'medicamento', sku: 'MED-002',
    currentStock: 15, minStock: 25, unit: 'frascos', unitPrice: 45000,
    supplier: 'Farmacol', lastRestocked: '2026-04-28', expiryDate: '2027-01-15', status: 'stock-bajo',
  },
  {
    id: 'inv-006', name: 'Suero Fisiológico 1L', category: 'insumo', sku: 'INS-002',
    currentStock: 80, minStock: 40, unit: 'litros', unitPrice: 12000,
    supplier: 'MedSupply', lastRestocked: '2026-05-20', expiryDate: '2027-06-01', status: 'disponible',
  },
  {
    id: 'inv-007', name: 'Furosemida 10mg', category: 'medicamento', sku: 'MED-003',
    currentStock: 200, minStock: 80, unit: 'tabletas', unitPrice: 350,
    supplier: 'Farmacol', lastRestocked: '2026-05-12', expiryDate: '2027-05-31', status: 'disponible',
  },
  {
    id: 'inv-008', name: 'Guantes Quirúrgicos M', category: 'insumo', sku: 'INS-003',
    currentStock: 3, minStock: 20, unit: 'cajas', unitPrice: 18000,
    supplier: 'MedSupply', lastRestocked: '2026-02-14', expiryDate: null, status: 'stock-bajo',
  },
  {
    id: 'inv-009', name: 'Hill\'s Prescription k/d', category: 'alimento', sku: 'ALI-001',
    currentStock: 24, minStock: 10, unit: 'bolsas 2kg', unitPrice: 95000,
    supplier: 'VetFood', lastRestocked: '2026-05-08', expiryDate: '2026-11-30', status: 'disponible',
  },
  {
    id: 'inv-010', name: 'Metamizol 500mg/mL', category: 'medicamento', sku: 'MED-004',
    currentStock: 35, minStock: 20, unit: 'ampollas', unitPrice: 6500,
    supplier: 'Farmacol', lastRestocked: '2026-04-05', expiryDate: '2026-12-31', status: 'disponible',
  },
  {
    id: 'inv-011', name: 'Otomax gotas', category: 'medicamento', sku: 'MED-005',
    currentStock: 12, minStock: 15, unit: 'frascos', unitPrice: 38000,
    supplier: 'Farmacol', lastRestocked: '2026-03-22', expiryDate: '2027-02-28', status: 'stock-bajo',
  },
  {
    id: 'inv-012', name: 'Jeringas 3mL', category: 'insumo', sku: 'INS-004',
    currentStock: 500, minStock: 200, unit: 'unidades', unitPrice: 800,
    supplier: 'MedSupply', lastRestocked: '2026-05-18', expiryDate: null, status: 'disponible',
  },
  {
    id: 'inv-013', name: 'Hexaxim (hexavalente)', category: 'vacuna', sku: 'VAC-003',
    currentStock: 0, minStock: 15, unit: 'dosis', unitPrice: 55000,
    supplier: 'BioVet', lastRestocked: '2026-01-30', expiryDate: '2026-07-15', status: 'agotado',
  },
  {
    id: 'inv-014', name: 'Comida Royal Canin Junior', category: 'alimento', sku: 'ALI-002',
    currentStock: 60, minStock: 20, unit: 'bolsas 3kg', unitPrice: 72000,
    supplier: 'VetFood', lastRestocked: '2026-05-25', expiryDate: '2026-12-15', status: 'disponible',
  },
  {
    id: 'inv-015', name: 'Termómetro digital', category: 'equipo', sku: 'EQP-001',
    currentStock: 5, minStock: 3, unit: 'unidades', unitPrice: 45000,
    supplier: 'MedSupply', lastRestocked: '2025-11-10', expiryDate: null, status: 'disponible',
  },
]

export const useInventoryStore = defineStore('inventory', () => {
  const items = ref<InventoryItem[]>(MOCK_INVENTORY)
  const searchQuery = ref('')
  const selectedCategory = ref<InventoryCategory | 'all'>('all')

  const filteredItems = computed(() => {
    return items.value
      .filter((i) => selectedCategory.value === 'all' || i.category === selectedCategory.value)
      .filter((i) => i.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                     i.sku.toLowerCase().includes(searchQuery.value.toLowerCase()))
  })

  const totalItems = computed(() => filteredItems.value.length)
  const allItemsCount = computed(() => items.value.length)
  const availableCount = computed(() => filteredItems.value.filter((i) => i.status === 'disponible').length)
  const lowStockCount = computed(() => filteredItems.value.filter((i) => i.status === 'stock-bajo').length)
  const outOfStockCount = computed(() => filteredItems.value.filter((i) => i.status === 'agotado').length)

  function calculateStatus(currentStock: number, minStock: number): InventoryStatus {
    if (currentStock === 0) return 'agotado'
    if (currentStock <= minStock) return 'stock-bajo'
    return 'disponible'
  }

  function addItem(item: Omit<InventoryItem, 'id' | 'unitPrice' | 'supplier' | 'lastRestocked' | 'status'>) {
    items.value.unshift({
      id: `inv-${Date.now()}`,
      unitPrice: 0,
      supplier: '-',
      lastRestocked: new Date().toISOString().slice(0, 10),
      status: calculateStatus(item.currentStock, item.minStock),
      ...item,
      expiryDate: item.expiryDate || null,
    })
  }

  function updateItem(id: string, data: Omit<InventoryItem, 'id' | 'unitPrice' | 'supplier' | 'lastRestocked' | 'status'>) {
    const index = items.value.findIndex((i) => i.id === id)
    if (index === -1) return
    items.value[index] = {
      ...items.value[index],
      ...data,
      status: calculateStatus(data.currentStock, data.minStock),
      expiryDate: data.expiryDate || null,
    }
  }

  function useItem(id: string, quantity: number) {
    const index = items.value.findIndex((i) => i.id === id)
    if (index === -1 || quantity <= 0) return
    const item = items.value[index]
    const nextStock = Math.max(0, item.currentStock - quantity)
    items.value[index] = {
      ...item,
      currentStock: nextStock,
      status: calculateStatus(nextStock, item.minStock),
    }
  }

  function restockItem(id: string, quantity: number) {
    const index = items.value.findIndex((i) => i.id === id)
    if (index === -1 || quantity <= 0) return
    const item = items.value[index]
    const nextStock = item.currentStock + quantity
    items.value[index] = {
      ...item,
      currentStock: nextStock,
      status: calculateStatus(nextStock, item.minStock),
    }
  }

  return {
    items,
    searchQuery,
    selectedCategory,
    filteredItems,
    totalItems,
    allItemsCount,
    availableCount,
    lowStockCount,
    outOfStockCount,
    addItem,
    updateItem,
    useItem,
    restockItem,
  }
})
