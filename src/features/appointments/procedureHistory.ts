import { vaccineOptions } from './procedureManagement'
import { APPOINTMENT_STATUS_LABEL, APPOINTMENT_TYPE_LABEL } from './display'
import type {
  Appointment,
  AppointmentProcedureManagement,
  ConsultationDiagnosisEntry,
  ConsultationTreatmentEntry,
  PatientHistoryRecord,
  SurgeryMedicationEntry,
  TextProcedureEntry,
  VitalSignsEntry,
} from './types'
import type { DetailItem, DetailSection } from '@/shared/types/detailSections'

function joinTextEntries(entries: TextProcedureEntry[]): string {
  return entries
    .map((entry) => entry.value.trim())
    .filter(Boolean)
    .join('. ')
}

function valueOrEmpty(value: string | string[] | null | undefined): string {
  if (Array.isArray(value)) return value.length > 0 ? value.join(', ') : 'Sin registrar'

  const normalized = value?.trim()
  return normalized ? normalized : 'Sin registrar'
}

function yesNoLabel(value: string): string {
  if (value === 'si') return 'Sí'
  if (value === 'no') return 'No'
  return valueOrEmpty(value)
}

function vaccineLabel(value: string): string {
  return vaccineOptions.find((option) => option.value === value)?.label ?? valueOrEmpty(value)
}

function addSection(sections: DetailSection[], title: string, items: DetailItem[]): void {
  sections.push({ title, items })
}

function createVitalsItems(entries: VitalSignsEntry[]): DetailItem[] {
  if (entries.length === 0) {
    return [{ label: 'Signos vitales', value: 'Sin registrar' }]
  }

  return entries.flatMap((entry, index) => {
    const prefix = entries.length > 1 ? `Registro ${index + 1} - ` : ''

    return [
      { label: `${prefix}Peso`, value: entry.weightKg ? `${entry.weightKg} kg` : 'Sin registrar' },
      {
        label: `${prefix}Temperatura`,
        value: entry.temperatureC ? `${entry.temperatureC} °C` : 'Sin registrar',
      },
      {
        label: `${prefix}Frecuencia cardiaca`,
        value: entry.heartRate ? `${entry.heartRate} lpm` : 'Sin registrar',
      },
      {
        label: `${prefix}Frecuencia respiratoria`,
        value: entry.respiratoryRate ? `${entry.respiratoryRate} rpm` : 'Sin registrar',
      },
      { label: `${prefix}Estado general`, value: valueOrEmpty(entry.generalStatus) },
    ]
  })
}

function createConsultationDiagnosisItems(entries: ConsultationDiagnosisEntry[]): DetailItem[] {
  if (entries.length === 0) {
    return [{ label: 'Evaluación y diagnóstico', value: 'Sin registrar' }]
  }

  return entries.flatMap((entry, index) => {
    const prefix = entries.length > 1 ? `Diagnóstico ${index + 1} - ` : ''

    return [
      { label: `${prefix}Sistema afectado`, value: valueOrEmpty(entry.affectedSystems) },
      {
        label: `${prefix}Diagnóstico presuntivo`,
        value: valueOrEmpty(entry.presumptiveDiagnosis),
      },
      {
        label: `${prefix}Diagnóstico definitivo`,
        value: valueOrEmpty(entry.definitiveDiagnosis),
      },
      { label: `${prefix}Gravedad`, value: valueOrEmpty(entry.severity) },
      { label: `${prefix}Exámenes requeridos`, value: valueOrEmpty(entry.requiredExams) },
      {
        label: `${prefix}Requiere hospitalización`,
        value: yesNoLabel(entry.requiresHospitalization),
      },
    ]
  })
}

function createConsultationTreatmentItems(entries: ConsultationTreatmentEntry[]): DetailItem[] {
  if (entries.length === 0) {
    return [{ label: 'Tratamiento', value: 'Sin registrar' }]
  }

  return entries.flatMap((entry, index) => {
    const prefix = entries.length > 1 ? `Tratamiento ${index + 1} - ` : ''
    const medications = entry.medications
      .map((medication) =>
        [medication.name, medication.dose, medication.frequency].filter(Boolean).join(' - '),
      )
      .filter(Boolean)

    return [
      {
        label: `${prefix}Tratamiento indicado`,
        value: valueOrEmpty(entry.indicatedTreatment),
      },
      { label: `${prefix}Medicamentos`, value: valueOrEmpty(medications) },
      { label: `${prefix}Recomendaciones`, value: valueOrEmpty(entry.recommendations) },
      { label: `${prefix}Restricciones`, value: valueOrEmpty(entry.restrictions) },
      { label: `${prefix}Próximo control`, value: valueOrEmpty(entry.nextControlDate) },
    ]
  })
}

function createSurgeryMedicationSummary(entries: SurgeryMedicationEntry[]): string {
  const medications = entries
    .map((entry) =>
      [entry.medication, entry.dose, entry.route, entry.time].filter(Boolean).join(' - '),
    )
    .filter(Boolean)

  return valueOrEmpty(medications)
}

function createHistoryDetails(
  appointment: Appointment,
  form: AppointmentProcedureManagement,
): DetailSection[] {
  const sections: DetailSection[] = []

  addSection(sections, 'Información de la cita', [
    { label: 'Cita', value: appointment.id },
    { label: 'Motivo de consulta', value: APPOINTMENT_TYPE_LABEL[appointment.type] },
    { label: 'Estado', value: APPOINTMENT_STATUS_LABEL[appointment.status] },
    {
      label: 'Fecha y hora',
      value: `${appointment.date} ${appointment.startTime} - ${appointment.endTime}`,
    },
    { label: 'Paciente', value: appointment.petName },
    { label: 'Propietario', value: appointment.ownerName },
    { label: 'Veterinario responsable', value: valueOrEmpty(form.responsibleVet) },
    { label: 'Fecha y hora de atención', value: valueOrEmpty(form.attentionDateTime) },
  ])

  addSection(sections, 'Información general', [
    { label: 'Motivo detallado', value: valueOrEmpty(form.detailedReason) },
    { label: 'Síntomas reportados', value: valueOrEmpty(joinTextEntries(form.symptoms)) },
    {
      label: 'Antecedentes relevantes',
      value: valueOrEmpty(joinTextEntries(form.relevantHistory)),
    },
    {
      label: 'Evaluación y diagnóstico',
      value: valueOrEmpty(joinTextEntries(form.evaluationNotes)),
    },
    { label: 'Tratamiento', value: valueOrEmpty(joinTextEntries(form.treatmentNotes)) },
    { label: 'Observaciones', value: valueOrEmpty(joinTextEntries(form.observations)) },
  ])

  addSection(sections, 'Signos vitales', createVitalsItems(form.vitalSigns))

  if (appointment.type === 'consulta') {
    addSection(
      sections,
      'Evaluación y diagnóstico de consulta',
      createConsultationDiagnosisItems(form.consultationDiagnoses),
    )
    addSection(
      sections,
      'Tratamiento de consulta',
      createConsultationTreatmentItems(form.consultationTreatments),
    )
  }

  if (appointment.type === 'vacuna') {
    addSection(sections, 'Vacunación', [
      { label: 'Vacuna aplicada', value: vaccineLabel(form.vaccination.vaccineApplied) },
      {
        label: 'Enfermedades cubiertas',
        value: valueOrEmpty(form.vaccination.coveredDiseases),
      },
      { label: 'Laboratorio/fabricante', value: valueOrEmpty(form.vaccination.manufacturer) },
      { label: 'Número de lote', value: valueOrEmpty(form.vaccination.lotNumber) },
      { label: 'Fecha de vencimiento', value: valueOrEmpty(form.vaccination.expirationDate) },
      { label: 'Dosis aplicada', value: valueOrEmpty(form.vaccination.doseApplied) },
      {
        label: 'Vía de administración',
        value: valueOrEmpty(form.vaccination.administrationRoute),
      },
      { label: 'Zona de aplicación', value: valueOrEmpty(form.vaccination.applicationZone) },
      { label: 'Refuerzo', value: yesNoLabel(form.vaccination.booster) },
      { label: 'Fecha de próxima dosis', value: valueOrEmpty(form.vaccination.nextDoseDate) },
    ])
  }

  if (appointment.type === 'cirugia') {
    addSection(sections, 'Información preoperatoria', [
      { label: 'Procedimiento quirúrgico', value: valueOrEmpty(form.surgery.surgicalProcedure) },
      { label: 'Diagnóstico asociado', value: valueOrEmpty(form.surgery.associatedDiagnosis) },
      { label: 'Nivel de riesgo', value: valueOrEmpty(form.surgery.riskLevel) },
      { label: 'Ayuno confirmado', value: yesNoLabel(form.surgery.fastingConfirmed) },
      {
        label: 'Exámenes prequirúrgicos revisados',
        value: yesNoLabel(form.surgery.preSurgicalExamsReviewed),
      },
      { label: 'Consentimiento firmado', value: yesNoLabel(form.surgery.consentSigned) },
      {
        label: 'Observaciones preoperatorias',
        value: valueOrEmpty(form.surgery.preoperativeObservations),
      },
    ])

    addSection(sections, 'Equipo quirúrgico', [
      { label: 'Cirujano principal', value: valueOrEmpty(form.surgery.mainSurgeon) },
      { label: 'Anestesiólogo', value: valueOrEmpty(form.surgery.anesthesiologist) },
      { label: 'Auxiliares', value: valueOrEmpty(form.surgery.assistants) },
      { label: 'Tipo de anestesia', value: valueOrEmpty(form.surgery.anesthesiaType) },
    ])

    addSection(sections, 'Registro del procedimiento', [
      { label: 'Hora de inicio', value: valueOrEmpty(form.surgery.startTime) },
      { label: 'Hora de finalización', value: valueOrEmpty(form.surgery.endTime) },
      { label: 'Técnica utilizada', value: valueOrEmpty(form.surgery.techniqueUsed) },
      { label: 'Hallazgos quirúrgicos', value: valueOrEmpty(form.surgery.surgicalFindings) },
      {
        label: 'Medicamentos administrados',
        value: createSurgeryMedicationSummary(form.surgery.administeredMedications),
      },
      { label: 'Complicaciones', value: valueOrEmpty(form.surgery.complications) },
      { label: 'Muestras tomadas', value: yesNoLabel(form.surgery.samplesTaken) },
      { label: 'Descripción de muestras', value: valueOrEmpty(form.surgery.sampleDescription) },
    ])

    addSection(sections, 'Posoperatorio', [
      { label: 'Estado al finalizar', value: valueOrEmpty(form.surgery.finalStatus) },
      {
        label: 'Tratamiento posoperatorio',
        value: valueOrEmpty(form.surgery.postoperativeTreatment),
      },
      {
        label: 'Recomendaciones de cuidado',
        value: valueOrEmpty(form.surgery.careRecommendations),
      },
      { label: 'Fecha para retirar puntos', value: valueOrEmpty(form.surgery.sutureRemovalDate) },
      { label: 'Próximo control', value: valueOrEmpty(form.surgery.nextControlDate) },
      {
        label: 'Requiere hospitalización',
        value: yesNoLabel(form.surgery.requiresHospitalization),
      },
    ])
  }

  return sections
}

function getDiagnosis(appointment: Appointment, form: AppointmentProcedureManagement): string {
  if (appointment.type === 'consulta') {
    const diagnosis = form.consultationDiagnoses[0]
    return (
      diagnosis?.definitiveDiagnosis.trim() ||
      diagnosis?.presumptiveDiagnosis.trim() ||
      joinTextEntries(form.evaluationNotes) ||
      form.detailedReason.trim() ||
      'Consulta general'
    )
  }

  if (appointment.type === 'vacuna') {
    const vaccine =
      vaccineOptions.find((option) => option.value === form.vaccination.vaccineApplied)?.label ??
      form.vaccination.vaccineApplied
    return vaccine ? `Vacunación: ${vaccine}` : 'Vacunación'
  }

  if (appointment.type === 'cirugia') {
    return (
      form.surgery.associatedDiagnosis.trim() ||
      form.surgery.surgicalProcedure.trim() ||
      'Procedimiento quirúrgico'
    )
  }

  return (
    joinTextEntries(form.evaluationNotes) ||
    form.detailedReason.trim() ||
    `Atención de ${appointment.type}`
  )
}

function getTreatment(appointment: Appointment, form: AppointmentProcedureManagement): string {
  if (appointment.type === 'consulta') {
    const treatments = form.consultationTreatments
      .flatMap((entry) => [
        entry.indicatedTreatment.trim(),
        ...entry.medications.map((medication) =>
          [medication.name, medication.dose, medication.frequency].filter(Boolean).join(' - '),
        ),
      ])
      .filter(Boolean)

    return treatments.join('. ') || joinTextEntries(form.treatmentNotes) || 'Sin tratamiento'
  }

  if (appointment.type === 'vacuna') {
    const details = [
      form.vaccination.doseApplied && `Dosis ${form.vaccination.doseApplied}`,
      form.vaccination.administrationRoute && `Vía ${form.vaccination.administrationRoute}`,
      form.vaccination.applicationZone && `Zona ${form.vaccination.applicationZone}`,
    ].filter(Boolean)

    return details.join('. ') || 'Aplicación de vacuna'
  }

  if (appointment.type === 'cirugia') {
    return form.surgery.postoperativeTreatment.trim() || 'Procedimiento quirúrgico'
  }

  return joinTextEntries(form.treatmentNotes) || 'Sin tratamiento'
}

export function createPatientHistoryRecord(
  appointment: Appointment,
  form: AppointmentProcedureManagement,
): PatientHistoryRecord {
  const notes = [
    form.detailedReason.trim(),
    joinTextEntries(form.symptoms),
    joinTextEntries(form.observations),
  ].filter(Boolean)

  return {
    id: `procedure-${appointment.id}`,
    date: form.attentionDateTime.split('T')[0] || appointment.date,
    vetName: form.responsibleVet,
    diagnosis: getDiagnosis(appointment, form),
    treatment: getTreatment(appointment, form),
    notes: notes.join('. '),
    details: createHistoryDetails(appointment, form),
  }
}
