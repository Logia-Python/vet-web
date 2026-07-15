import type { Appointment, AppointmentStatus, AppointmentType } from './types'

export type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info'

interface StatusCardConfig {
  card: string
  icon: string
  name: string
  meta: string
  badge: string
  badgeIcon: string
  label: string
}

export const APPOINTMENT_TYPE_LABEL: Record<AppointmentType, string> = {
  consulta: 'Consulta',
  vacuna: 'Vacuna',
  cirugia: 'Cirugia',
  control: 'Control',
  emergencia: 'Emergencia',
}

export const SERVICE_ICON_BY_TYPE: Record<AppointmentType, string> = {
  consulta: 'stethoscope',
  vacuna: 'syringe',
  cirugia: 'scissors',
  control: 'activity',
  emergencia: 'siren',
}

export const APPOINTMENT_STATUS_LABEL: Record<AppointmentStatus, string> = {
  scheduled: 'Programada',
  'in-progress': 'En curso',
  completed: 'Completada',
  cancelled: 'Cancelada',
}

export const APPOINTMENT_STATUS_BADGE_VARIANT: Record<AppointmentStatus, BadgeVariant> = {
  scheduled: 'info',
  'in-progress': 'warning',
  completed: 'success',
  cancelled: 'error',
}

export const STATUS_PILL_CLASSES: Record<'all' | AppointmentStatus, string> = {
  all: 'border-primary-200 bg-surface-subtle text-primary-900',
  completed: 'border-primary-200 bg-primary-50 text-primary-900',
  'in-progress': 'border-amber-200 bg-amber-50 text-amber-900',
  scheduled: 'border-blue-200 bg-bg-secondary text-blue-700',
  cancelled: 'border-red-200 bg-red-50 text-red-700',
}

export const INACTIVE_STATUS_PILL_CLASS =
  'border-border bg-surface text-content-muted hover:bg-surface-muted hover:text-content'

export const MONTH_APPOINTMENT_CLASSES: Record<AppointmentStatus, string> = {
  completed: 'bg-primary-50 text-primary-900',
  'in-progress': 'bg-amber-50 text-amber-900',
  scheduled: 'bg-bg-secondary text-blue-700',
  cancelled: 'bg-red-50 text-red-700 line-through opacity-60',
}

export const APPOINTMENT_STATUS_CARD_CONFIG: Record<AppointmentStatus, StatusCardConfig> = {
  completed: {
    card: 'border border-primary-200 bg-primary-50 hover:bg-surface-subtle',
    icon: 'bg-primary-100 text-primary-700',
    name: 'text-primary-900',
    meta: 'text-primary-700',
    badge: 'bg-primary-100 text-primary-700',
    badgeIcon: 'check-circle',
    label: APPOINTMENT_STATUS_LABEL.completed,
  },
  'in-progress': {
    card: 'border border-amber-200 bg-amber-50 hover:bg-amber-100',
    icon: 'bg-amber-100 text-amber-700',
    name: 'text-amber-900',
    meta: 'text-amber-700',
    badge: 'bg-amber-100 text-amber-700',
    badgeIcon: 'clock',
    label: APPOINTMENT_STATUS_LABEL['in-progress'],
  },
  scheduled: {
    card: 'border border-blue-200 bg-bg-secondary hover:bg-bg-primary',
    icon: 'bg-bg-primary text-blue-700',
    name: 'text-blue-700',
    meta: 'text-blue-700',
    badge: 'bg-bg-primary text-blue-700',
    badgeIcon: 'calendar',
    label: APPOINTMENT_STATUS_LABEL.scheduled,
  },
  cancelled: {
    card: 'border border-red-200 bg-red-50 hover:bg-red-100',
    icon: 'bg-red-100 text-red-700',
    name: 'text-red-700 line-through',
    meta: 'text-red-700',
    badge: 'bg-red-100 text-red-700',
    badgeIcon: 'circle-x',
    label: APPOINTMENT_STATUS_LABEL.cancelled,
  },
}

export function canModifyAppointment(appointment: Appointment): boolean {
  return appointment.status !== 'completed' && appointment.status !== 'cancelled'
}
