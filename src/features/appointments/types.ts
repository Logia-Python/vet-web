export type AppointmentStatus = 'scheduled' | 'in-progress' | 'completed' | 'cancelled'
export type AppointmentType = 'consulta' | 'vacuna' | 'cirugia' | 'control' | 'emergencia'
export type AppointmentViewMode = 'day' | 'week' | 'month'

export interface ReschedulePayload {
  appointmentId: string
  date: string
  startTime?: string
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
