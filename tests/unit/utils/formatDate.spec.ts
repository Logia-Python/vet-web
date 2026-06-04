import { describe, it, expect } from 'vitest'

import { formatDate } from '@/shared/utils/formatDate'

describe('formatDate', () => {
  it('formatea una fecha ISO válida', () => {
    expect(formatDate('2026-05-28T00:00:00Z')).not.toBe('')
  })

  it('retorna cadena vacía para una fecha inválida', () => {
    expect(formatDate('no-es-fecha')).toBe('')
  })
})
