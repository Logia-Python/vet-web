import type {
  Appointment,
  AppointmentProcedureManagement,
  ConsultationDiagnosisEntry,
  ConsultationTreatmentEntry,
  SurgeryMedicationEntry,
  SurgeryProcedure,
  TextProcedureEntry,
  TreatmentMedicationEntry,
  VaccinationProcedure,
  VitalSignsEntry,
} from './types'

export type TextEntryKey =
  | 'symptoms'
  | 'relevantHistory'
  | 'evaluationNotes'
  | 'treatmentNotes'
  | 'observations'

export const generalStatusOptions = [
  { value: 'stable', label: 'Estable' },
  { value: 'observation', label: 'Observación' },
  { value: 'critical', label: 'Crítico' },
]

export const severityOptions = [
  { value: 'leve', label: 'Leve' },
  { value: 'moderada', label: 'Moderada' },
  { value: 'grave', label: 'Grave' },
]

export const yesNoOptions = [
  { value: 'si', label: 'Sí' },
  { value: 'no', label: 'No' },
]

export const routeOptions = [
  { value: 'subcutanea', label: 'Subcutánea' },
  { value: 'intramuscular', label: 'Intramuscular' },
  { value: 'otra', label: 'Otra' },
]

export const surgicalRiskOptions = [
  { value: 'bajo', label: 'Bajo' },
  { value: 'medio', label: 'Medio' },
  { value: 'alto', label: 'Alto' },
]

export const vetOptions = [
  { value: 'Dr. Martínez', label: 'Dr. Martínez' },
  { value: 'Dra. López', label: 'Dra. López' },
  { value: 'Dr. Herrera', label: 'Dr. Herrera' },
]

export const surgicalStaffOptions = [
  'Dr. Martínez',
  'Dra. López',
  'Dr. Herrera',
  'Laura Sánchez',
  'Camila Ríos',
  'Mateo Gómez',
]

export const anesthesiaOptions = [
  { value: 'general-inhalada', label: 'General inhalada' },
  { value: 'general-inyectable', label: 'General inyectable' },
  { value: 'local', label: 'Local' },
  { value: 'sedacion', label: 'Sedación' },
]

export const affectedSystemOptions = [
  'Digestivo',
  'Respiratorio',
  'Cardiovascular',
  'Dermatológico',
  'Neurológico',
  'Oftálmico',
  'Músculo-esquelético',
]

export const examOptions = [
  'Hemograma',
  'Química sanguínea',
  'Radiografía',
  'Ecografía',
  'Coprológico',
  'Uroanálisis',
]

export const vaccineDiseaseMap: Record<string, string> = {
  polivalente: 'Moquillo, parvovirus, hepatitis, parainfluenza y leptospirosis',
  rabia: 'Rabia',
  tripleFelina: 'Rinotraqueitis, calicivirus y panleucopenia felina',
  bordetella: 'Bordetella bronchiseptica',
}

export const vaccineOptions = [
  { value: 'polivalente', label: 'Polivalente canina' },
  { value: 'rabia', label: 'Rabia' },
  { value: 'tripleFelina', label: 'Triple felina' },
  { value: 'bordetella', label: 'Bordetella' },
]

export const applicationZoneOptions = [
  { value: 'interescapular', label: 'Interescapular' },
  { value: 'miembro-anterior', label: 'Miembro anterior' },
  { value: 'miembro-posterior', label: 'Miembro posterior' },
  { value: 'lateral-torax', label: 'Lateral del tórax' },
]

export function createEntryId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function createTextEntry(): TextProcedureEntry {
  return { id: createEntryId('text'), value: '' }
}

export function createVitalSignsEntry(): VitalSignsEntry {
  return {
    id: createEntryId('vitals'),
    weightKg: '',
    temperatureC: '',
    heartRate: '',
    respiratoryRate: '',
    generalStatus: 'stable',
  }
}

export function createConsultationDiagnosisEntry(): ConsultationDiagnosisEntry {
  return {
    id: createEntryId('diagnosis'),
    affectedSystems: [],
    presumptiveDiagnosis: '',
    definitiveDiagnosis: '',
    severity: 'leve',
    requiredExams: [],
    requiresHospitalization: 'no',
  }
}

export function createMedicationEntry(): TreatmentMedicationEntry {
  return {
    id: createEntryId('medication'),
    name: '',
    dose: '',
    frequency: '',
  }
}

export function createConsultationTreatmentEntry(): ConsultationTreatmentEntry {
  return {
    id: createEntryId('treatment'),
    indicatedTreatment: '',
    medications: [createMedicationEntry()],
    recommendations: '',
    restrictions: '',
    nextControlDate: '',
  }
}

export function createVaccinationProcedure(): VaccinationProcedure {
  return {
    vaccineApplied: '',
    coveredDiseases: '',
    manufacturer: '',
    lotNumber: '',
    expirationDate: '',
    doseApplied: '',
    administrationRoute: 'subcutanea',
    applicationZone: '',
    booster: 'no',
    nextDoseDate: '',
  }
}

export function createSurgeryMedicationEntry(): SurgeryMedicationEntry {
  return {
    id: createEntryId('surgery-medication'),
    medication: '',
    dose: '',
    route: '',
    time: '',
  }
}

export function createSurgeryProcedure(): SurgeryProcedure {
  return {
    surgicalProcedure: '',
    associatedDiagnosis: '',
    riskLevel: '',
    fastingConfirmed: '',
    preSurgicalExamsReviewed: '',
    consentSigned: '',
    preoperativeObservations: '',
    mainSurgeon: '',
    anesthesiologist: '',
    assistants: [],
    anesthesiaType: '',
    startTime: '',
    endTime: '',
    techniqueUsed: '',
    surgicalFindings: '',
    administeredMedications: [createSurgeryMedicationEntry()],
    complications: '',
    samplesTaken: '',
    sampleDescription: '',
    finalStatus: '',
    postoperativeTreatment: '',
    careRecommendations: '',
    sutureRemovalDate: '',
    nextControlDate: '',
    requiresHospitalization: '',
  }
}

export function createEmptyProcedureForm(appointment: Appointment): AppointmentProcedureManagement {
  return {
    appointmentId: appointment.id,
    responsibleVet: appointment.vetName,
    attentionDateTime: `${appointment.date}T${appointment.startTime}`,
    detailedReason: '',
    symptoms: [],
    relevantHistory: [],
    vitalSigns: [],
    evaluationNotes: [],
    treatmentNotes: [],
    observations: [],
    consultationDiagnoses:
      appointment.type === 'consulta' ? [createConsultationDiagnosisEntry()] : [],
    consultationTreatments: [],
    vaccination: createVaccinationProcedure(),
    surgery: createSurgeryProcedure(),
  }
}

export function normalizeProcedureForm(
  savedForm: AppointmentProcedureManagement,
  appointment: Appointment,
): AppointmentProcedureManagement {
  const emptyForm = createEmptyProcedureForm(appointment)
  const nextForm = structuredClone(savedForm)

  return {
    ...emptyForm,
    ...nextForm,
    surgery: nextForm.surgery ?? emptyForm.surgery,
  }
}

export function hasConsultationDiagnosis(form: AppointmentProcedureManagement): boolean {
  return form.consultationDiagnoses.some(
    (entry) =>
      entry.presumptiveDiagnosis.trim() ||
      entry.definitiveDiagnosis.trim() ||
      entry.affectedSystems.length > 0,
  )
}

export function hasValidSurgeryProcedure(form: AppointmentProcedureManagement): boolean {
  const surgery = form.surgery
  const hasRequiredMedication = surgery.administeredMedications.some(
    (entry) => entry.medication.trim() && entry.dose.trim() && entry.route.trim() && entry.time,
  )
  const hasSampleDescription =
    surgery.samplesTaken === 'no' || Boolean(surgery.sampleDescription.trim())

  return Boolean(
    surgery.surgicalProcedure.trim() &&
    surgery.associatedDiagnosis.trim() &&
    surgery.riskLevel &&
    surgery.fastingConfirmed &&
    surgery.preSurgicalExamsReviewed &&
    surgery.consentSigned &&
    surgery.preoperativeObservations.trim() &&
    surgery.mainSurgeon &&
    surgery.anesthesiologist &&
    surgery.assistants.length > 0 &&
    surgery.anesthesiaType &&
    surgery.startTime &&
    surgery.endTime &&
    surgery.techniqueUsed.trim() &&
    surgery.surgicalFindings.trim() &&
    hasRequiredMedication &&
    surgery.complications.trim() &&
    surgery.samplesTaken &&
    hasSampleDescription &&
    surgery.finalStatus &&
    surgery.postoperativeTreatment.trim() &&
    surgery.careRecommendations.trim() &&
    surgery.sutureRemovalDate &&
    surgery.nextControlDate &&
    surgery.requiresHospitalization,
  )
}
