export type InventoryCategory = 'medicamento' | 'insumo' | 'vacuna' | 'alimento' | 'equipo'
export type InventoryStatus = 'disponible' | 'stock-bajo' | 'agotado'

export interface InventoryItem {
  id: string
  name: string
  category: InventoryCategory
  sku: string
  currentStock: number
  minStock: number
  unit: string
  unitPrice: number
  supplier: string
  lastRestocked: string
  expiryDate: string | null
  status: InventoryStatus
}
