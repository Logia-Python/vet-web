import type { DetailSection } from '@/shared/types/detailSections'

export type PetSpecies = 'perro' | 'gato' | 'conejo' | 'ave' | 'otro'
export type PetSex = 'macho' | 'hembra'
export type HospitalizationStatus = 'stable' | 'critical' | 'observation'

export interface Pet {
  id: string
  name: string
  species: PetSpecies
  breed: string
  sex: PetSex
  birthDate: string
  weightKg: number
  ownerName: string
  ownerPhone: string
  ownerEmail: string
  isHospitalized: boolean
  hospitalizationStatus: HospitalizationStatus | null
  lastVisit: string | null
  notes: string
}

export interface MedicalRecord {
  id: string
  petId: string
  date: string
  vetName: string
  diagnosis: string
  treatment: string
  notes: string
  details?: DetailSection[]
}

export interface Medication {
  id: string
  petId: string
  name: string
  dose: string
  frequency: string
  startDate: string
  endDate: string | null
  active: boolean
}
