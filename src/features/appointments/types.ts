import type { DetailSection } from '@/shared/types/detailSections'

export type AppointmentStatus = 'scheduled' | 'in-progress' | 'completed' | 'cancelled'
export type AppointmentType = 'consulta' | 'vacuna' | 'cirugia' | 'control' | 'emergencia'
export type AppointmentViewMode = 'day' | 'week' | 'month'

export interface ReschedulePayload {
  appointmentId: string
  date: string
  startTime?: string
}

export interface PatientHistoryRecord {
  id: string
  date: string
  vetName: string
  diagnosis: string
  treatment: string
  notes: string
  details?: DetailSection[]
}

export interface Appointment {
  id: string
  petId: string
  petName: string
  ownerName: string
  ownerPhone: string
  vetName: string
  date: string
  startTime: string
  endTime: string
  type: AppointmentType
  status: AppointmentStatus
  notes: string
}

export interface NewAppointmentForm {
  petId?: string
  petName: string
  ownerName: string
  ownerPhone: string
  vetName: string
  date: string
  startTime: string
  type: AppointmentType
  notes: string
}

export type GeneralStatus = 'stable' | 'observation' | 'critical'
export type Severity = 'leve' | 'moderada' | 'grave'
export type YesNoValue = 'si' | 'no'
export type AdministrationRoute = 'subcutanea' | 'intramuscular' | 'otra'
export type SurgicalRiskLevel = 'bajo' | 'medio' | 'alto'
export type SurgicalEndStatus = 'stable' | 'observation' | 'critical'

export interface TextProcedureEntry {
  id: string
  value: string
}

export interface VitalSignsEntry {
  id: string
  weightKg: string
  temperatureC: string
  heartRate: string
  respiratoryRate: string
  generalStatus: GeneralStatus
}

export interface ConsultationDiagnosisEntry {
  id: string
  affectedSystems: string[]
  presumptiveDiagnosis: string
  definitiveDiagnosis: string
  severity: Severity
  requiredExams: string[]
  requiresHospitalization: YesNoValue
}

export interface TreatmentMedicationEntry {
  id: string
  name: string
  dose: string
  frequency: string
}

export interface ConsultationTreatmentEntry {
  id: string
  indicatedTreatment: string
  medications: TreatmentMedicationEntry[]
  recommendations: string
  restrictions: string
  nextControlDate: string
}

export interface VaccinationProcedure {
  vaccineApplied: string
  coveredDiseases: string
  manufacturer: string
  lotNumber: string
  expirationDate: string
  doseApplied: string
  administrationRoute: AdministrationRoute
  applicationZone: string
  booster: YesNoValue
  nextDoseDate: string
}

export interface SurgeryMedicationEntry {
  id: string
  medication: string
  dose: string
  route: string
  time: string
}

export interface SurgeryProcedure {
  surgicalProcedure: string
  associatedDiagnosis: string
  riskLevel: SurgicalRiskLevel | ''
  fastingConfirmed: YesNoValue | ''
  preSurgicalExamsReviewed: YesNoValue | ''
  consentSigned: YesNoValue | ''
  preoperativeObservations: string
  mainSurgeon: string
  anesthesiologist: string
  assistants: string[]
  anesthesiaType: string
  startTime: string
  endTime: string
  techniqueUsed: string
  surgicalFindings: string
  administeredMedications: SurgeryMedicationEntry[]
  complications: string
  samplesTaken: YesNoValue | ''
  sampleDescription: string
  finalStatus: SurgicalEndStatus | ''
  postoperativeTreatment: string
  careRecommendations: string
  sutureRemovalDate: string
  nextControlDate: string
  requiresHospitalization: YesNoValue | ''
}

export interface AppointmentProcedureManagement {
  appointmentId: string
  responsibleVet: string
  attentionDateTime: string
  detailedReason: string
  symptoms: TextProcedureEntry[]
  relevantHistory: TextProcedureEntry[]
  vitalSigns: VitalSignsEntry[]
  evaluationNotes: TextProcedureEntry[]
  treatmentNotes: TextProcedureEntry[]
  observations: TextProcedureEntry[]
  consultationDiagnoses: ConsultationDiagnosisEntry[]
  consultationTreatments: ConsultationTreatmentEntry[]
  vaccination: VaccinationProcedure
  surgery: SurgeryProcedure
}
