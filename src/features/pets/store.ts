import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Pet, MedicalRecord, Medication } from './types'

const MOCK_PETS: Pet[] = [
  {
    id: 'pet-001', name: 'Luna', species: 'perro', breed: 'Golden Retriever', sex: 'hembra',
    birthDate: '2020-03-15', weightKg: 28.5, ownerName: 'María García', ownerPhone: '310-555-0101',
    ownerEmail: 'maria@example.com', isHospitalized: false, hospitalizationStatus: null,
    lastVisit: '2026-05-20', notes: 'Muy amigable, sin alergias conocidas',
  },
  {
    id: 'pet-002', name: 'Max', species: 'perro', breed: 'Labrador', sex: 'macho',
    birthDate: '2018-07-22', weightKg: 32.0, ownerName: 'Pedro Mora', ownerPhone: '310-555-0606',
    ownerEmail: 'pedro@example.com', isHospitalized: true, hospitalizationStatus: 'observation',
    lastVisit: '2026-06-03', notes: 'Ingresó por trauma. Monitorear signos vitales',
  },
  {
    id: 'pet-003', name: 'Milo', species: 'gato', breed: 'Persa', sex: 'macho',
    birthDate: '2021-11-08', weightKg: 4.2, ownerName: 'Carlos Ruiz', ownerPhone: '310-555-0202',
    ownerEmail: 'carlos@example.com', isHospitalized: false, hospitalizationStatus: null,
    lastVisit: '2026-04-10', notes: 'Vacunas al día',
  },
  {
    id: 'pet-004', name: 'Rocky', species: 'perro', breed: 'Bulldog Francés', sex: 'macho',
    birthDate: '2019-05-30', weightKg: 12.8, ownerName: 'Luis Pérez', ownerPhone: '310-555-0404',
    ownerEmail: 'luis@example.com', isHospitalized: true, hospitalizationStatus: 'stable',
    lastVisit: '2026-06-01', notes: 'Post-operatorio herniorrafia',
  },
  {
    id: 'pet-005', name: 'Bella', species: 'perro', breed: 'Beagle', sex: 'hembra',
    birthDate: '2022-01-14', weightKg: 10.3, ownerName: 'Ana Torres', ownerPhone: '310-555-0303',
    ownerEmail: 'ana@example.com', isHospitalized: false, hospitalizationStatus: null,
    lastVisit: '2026-05-28', notes: 'Control post-cirugía esterilización',
  },
  {
    id: 'pet-006', name: 'Nala', species: 'gato', breed: 'Siamés', sex: 'hembra',
    birthDate: '2023-04-02', weightKg: 3.8, ownerName: 'Sofía Castro', ownerPhone: '310-555-0707',
    ownerEmail: 'sofia@example.com', isHospitalized: false, hospitalizationStatus: null,
    lastVisit: '2026-03-15', notes: '',
  },
  {
    id: 'pet-007', name: 'Toby', species: 'conejo', breed: 'Mini Lop', sex: 'macho',
    birthDate: '2024-02-20', weightKg: 1.9, ownerName: 'Valentina Ríos', ownerPhone: '310-555-0808',
    ownerEmail: 'valentina@example.com', isHospitalized: false, hospitalizationStatus: null,
    lastVisit: '2026-02-28', notes: 'Primera visita',
  },
  {
    id: 'pet-008', name: 'Coco', species: 'ave', breed: 'Loro Amazona', sex: 'macho',
    birthDate: '2015-06-11', weightKg: 0.45, ownerName: 'Diana Vargas', ownerPhone: '310-555-0505',
    ownerEmail: 'diana@example.com', isHospitalized: false, hospitalizationStatus: null,
    lastVisit: '2026-01-20', notes: 'Revisión anual de plumaje',
  },
  {
    id: 'pet-009', name: 'Simba', species: 'gato', breed: 'Mestizo', sex: 'macho',
    birthDate: '2020-09-17', weightKg: 5.1, ownerName: 'Andrés Mejía', ownerPhone: '310-555-0909',
    ownerEmail: 'andres@example.com', isHospitalized: false, hospitalizationStatus: null,
    lastVisit: '2026-04-22', notes: '',
  },
  {
    id: 'pet-010', name: 'Canela', species: 'perro', breed: 'Poodle', sex: 'hembra',
    birthDate: '2017-12-03', weightKg: 6.7, ownerName: 'Marcela Ospina', ownerPhone: '310-555-1010',
    ownerEmail: 'marcela@example.com', isHospitalized: true, hospitalizationStatus: 'critical',
    lastVisit: '2026-06-04', notes: 'Fallo renal agudo. Tratamiento intensivo',
  },
]

const MOCK_RECORDS: MedicalRecord[] = [
  {
    id: 'rec-001', petId: 'pet-001', date: '2026-05-20', vetName: 'Dr. Martínez',
    diagnosis: 'Control anual — sin novedad', treatment: 'Ninguno',
    notes: 'Peso ideal. Próxima vacuna en 6 meses',
  },
  {
    id: 'rec-002', petId: 'pet-001', date: '2025-11-10', vetName: 'Dra. López',
    diagnosis: 'Otitis externa leve', treatment: 'Gotas Otomax 7 días',
    notes: 'Mejoría en 5 días. Limpiar oídos semanalmente',
  },
  {
    id: 'rec-003', petId: 'pet-002', date: '2026-06-03', vetName: 'Dra. López',
    diagnosis: 'Trauma por accidente vehicular', treatment: 'Radiografías, sutura, sedación',
    notes: 'Hospitalizado para observación 48 hrs',
  },
  {
    id: 'rec-004', petId: 'pet-003', date: '2026-04-10', vetName: 'Dr. Martínez',
    diagnosis: 'Vacunación anual', treatment: 'Triple felina + rabia',
    notes: 'Sin reacciones adversas',
  },
  {
    id: 'rec-005', petId: 'pet-004', date: '2026-06-01', vetName: 'Dr. Herrera',
    diagnosis: 'Herniorrafia umbilical', treatment: 'Cirugía correctiva + antibióticos 10 días',
    notes: 'Post-operatorio favorable',
  },
  {
    id: 'rec-006', petId: 'pet-005', date: '2026-05-28', vetName: 'Dr. Martínez',
    diagnosis: 'Control post-esterilización', treatment: 'Retiro puntos',
    notes: 'Cicatrización completa. Alta médica',
  },
  {
    id: 'rec-007', petId: 'pet-010', date: '2026-06-04', vetName: 'Dra. López',
    diagnosis: 'Fallo renal agudo', treatment: 'Fluidoterapia IV, dieta renal, furosemida',
    notes: 'Pronóstico reservado',
  },
]

const MOCK_MEDICATIONS: Medication[] = [
  {
    id: 'med-001', petId: 'pet-002', name: 'Amoxicilina', dose: '250 mg',
    frequency: 'Cada 8 horas', startDate: '2026-06-03', endDate: '2026-06-10', active: true,
  },
  {
    id: 'med-002', petId: 'pet-002', name: 'Metamizol', dose: '500 mg',
    frequency: 'Cada 12 horas (condicional al dolor)', startDate: '2026-06-03', endDate: null, active: true,
  },
  {
    id: 'med-003', petId: 'pet-004', name: 'Enrofloxacina', dose: '5 mg/kg',
    frequency: 'Cada 24 horas', startDate: '2026-06-01', endDate: '2026-06-11', active: true,
  },
  {
    id: 'med-004', petId: 'pet-010', name: 'Furosemida', dose: '2 mg/kg IV',
    frequency: 'Cada 6 horas', startDate: '2026-06-04', endDate: null, active: true,
  },
  {
    id: 'med-005', petId: 'pet-010', name: 'Solución Ringer Lactato', dose: '30 ml/h',
    frequency: 'Infusión continua', startDate: '2026-06-04', endDate: null, active: true,
  },
  {
    id: 'med-006', petId: 'pet-001', name: 'Otomax gotas', dose: '3-4 gotas por oído',
    frequency: 'Cada 12 horas', startDate: '2025-11-10', endDate: '2025-11-17', active: false,
  },
]

export const usePetsStore = defineStore('pets', () => {
  const pets = ref<Pet[]>(MOCK_PETS)
  const records = ref<MedicalRecord[]>(MOCK_RECORDS)
  const medications = ref<Medication[]>(MOCK_MEDICATIONS)
  const selectedPetId = ref<string | null>(null)
  const searchQuery = ref('')

  const filteredPets = computed(() => {
    const q = searchQuery.value.toLowerCase()
    if (!q) return pets.value
    return pets.value.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.ownerName.toLowerCase().includes(q) ||
        p.breed.toLowerCase().includes(q),
    )
  })

  const selectedPet = computed(() =>
    pets.value.find((p) => p.id === selectedPetId.value) ?? null,
  )

  function getRecordsForPet(petId: string): MedicalRecord[] {
    return records.value.filter((r) => r.petId === petId)
  }

  function getMedicationsForPet(petId: string): Medication[] {
    return medications.value.filter((m) => m.petId === petId)
  }

  function upsertMedicalRecord(record: MedicalRecord): void {
    const index = records.value.findIndex((item) => item.id === record.id)

    if (index === -1) {
      records.value.push(structuredClone(record))
    } else {
      records.value[index] = structuredClone(record)
    }

    const pet = pets.value.find((item) => item.id === record.petId)
    if (pet && (!pet.lastVisit || record.date > pet.lastVisit)) {
      pet.lastVisit = record.date
    }
  }

  return {
    pets,
    selectedPetId,
    searchQuery,
    filteredPets,
    selectedPet,
    getRecordsForPet,
    getMedicationsForPet,
    upsertMedicalRecord,
  }
})
