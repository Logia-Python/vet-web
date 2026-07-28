import { defineStore } from 'pinia'
import { ref, computed, toRaw } from 'vue'
import { createDate, dateOffset, getEndTime, toDateKey } from './calendar'
import type { Appointment, AppointmentProcedureManagement, NewAppointmentForm } from './types'

const todayStr = toDateKey(new Date())

const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-001',
    petId: 'pet-001',
    petName: 'Luna',
    ownerName: 'María García',
    ownerPhone: '310-555-0101',
    vetName: 'Dr. Martínez',
    date: todayStr,
    startTime: '09:00',
    endTime: '09:30',
    type: 'consulta',
    status: 'completed',
    notes: '',
  },
  {
    id: 'apt-002',
    petId: 'pet-003',
    petName: 'Milo',
    ownerName: 'Carlos Ruiz',
    ownerPhone: '310-555-0202',
    vetName: 'Dra. López',
    date: todayStr,
    startTime: '10:00',
    endTime: '10:30',
    type: 'vacuna',
    status: 'completed',
    notes: 'Traer cartilla',
  },
  {
    id: 'apt-003',
    petId: 'pet-001',
    petName: 'Luna',
    ownerName: 'María García',
    ownerPhone: '310-555-0101',
    vetName: 'Dr. Martínez',
    date: todayStr,
    startTime: '10:30',
    endTime: '11:00',
    type: 'consulta',
    status: 'in-progress',
    notes: '',
  },
  {
    id: 'apt-004',
    petId: 'pet-005',
    petName: 'Bella',
    ownerName: 'Ana Torres',
    ownerPhone: '310-555-0303',
    vetName: 'Dr. Martínez',
    date: todayStr,
    startTime: '11:00',
    endTime: '11:30',
    type: 'control',
    status: 'scheduled',
    notes: 'Control post-cirugia',
  },
  {
    id: 'apt-005',
    petId: 'pet-004',
    petName: 'Rocky',
    ownerName: 'Luis Pérez',
    ownerPhone: '310-555-0404',
    vetName: 'Dra. López',
    date: todayStr,
    startTime: '14:00',
    endTime: '14:30',
    type: 'consulta',
    status: 'scheduled',
    notes: '',
  },
  {
    id: 'apt-006',
    petId: 'pet-008',
    petName: 'Coco',
    ownerName: 'Diana Vargas',
    ownerPhone: '310-555-0505',
    vetName: 'Dr. Martínez',
    date: todayStr,
    startTime: '15:00',
    endTime: '15:30',
    type: 'vacuna',
    status: 'scheduled',
    notes: '',
  },
  {
    id: 'apt-007',
    petId: 'pet-002',
    petName: 'Max',
    ownerName: 'Pedro Mora',
    ownerPhone: '310-555-0606',
    vetName: 'Dra. López',
    date: dateOffset(-1),
    startTime: '09:00',
    endTime: '09:30',
    type: 'emergencia',
    status: 'completed',
    notes: 'Ingresó hospitalizado',
  },
  {
    id: 'apt-008',
    petId: 'pet-006',
    petName: 'Nala',
    ownerName: 'Sofía Castro',
    ownerPhone: '310-555-0707',
    vetName: 'Dr. Martínez',
    date: dateOffset(1),
    startTime: '10:00',
    endTime: '10:30',
    type: 'cirugia',
    status: 'scheduled',
    notes: 'Esterilización',
  },
]

export const useAppointmentsStore = defineStore('appointments', () => {
  const appointments = ref<Appointment[]>(MOCK_APPOINTMENTS)
  const procedureManagementForms = ref<Record<string, AppointmentProcedureManagement>>({})
  const procedureManagementDrafts = ref<Record<string, AppointmentProcedureManagement>>({})
  const selectedDate = ref<string>(todayStr)
  const viewMode = ref<'day' | 'week' | 'month'>('day')

  const appointmentsForSelectedDate = computed(() =>
    appointments.value.filter((a) => a.date === selectedDate.value),
  )

  function navigateDate(direction: 'prev' | 'next'): void {
    const d = createDate(selectedDate.value)
    const amount = direction === 'next' ? 1 : -1

    if (viewMode.value === 'month') {
      d.setMonth(d.getMonth() + amount)
    } else {
      d.setDate(d.getDate() + (viewMode.value === 'week' ? amount * 7 : amount))
    }

    selectedDate.value = toDateKey(d)
  }

  function addAppointment(form: NewAppointmentForm): void {
    appointments.value.push({
      id: `apt-${Date.now()}`,
      ...form,
      petId: form.petId ?? '',
      endTime: getEndTime(form.startTime),
      status: 'scheduled',
    })
  }

  function updateAppointment(id: string, form: NewAppointmentForm): void {
    const index = appointments.value.findIndex((appointment) => appointment.id === id)
    if (index === -1) return

    const current = appointments.value[index]
    if (current.status === 'completed' || current.status === 'cancelled') return

    appointments.value[index] = {
      ...current,
      ...form,
      endTime: getEndTime(form.startTime),
    }
  }

  function cancelAppointment(id: string): void {
    const appointment = appointments.value.find((item) => item.id === id)
    if (!appointment) return
    if (appointment.status === 'completed' || appointment.status === 'cancelled') return

    appointment.status = 'cancelled'
  }

  function rescheduleAppointment(id: string, date: string, startTime?: string): void {
    const appointment = appointments.value.find((item) => item.id === id)
    if (!appointment) return
    if (appointment.status === 'completed' || appointment.status === 'cancelled') return

    appointment.date = date

    if (startTime) {
      appointment.startTime = startTime
      appointment.endTime = getEndTime(startTime)
    }
  }

  function getProcedureManagementForm(
    appointmentId: string,
  ): AppointmentProcedureManagement | null {
    const form =
      procedureManagementDrafts.value[appointmentId] ??
      procedureManagementForms.value[appointmentId]
    if (!form) return null

    return structuredClone(toRaw(form))
  }

  function saveProcedureManagementDraft(form: AppointmentProcedureManagement): void {
    procedureManagementDrafts.value[form.appointmentId] = structuredClone(toRaw(form))
  }

  function saveProcedureManagementForm(form: AppointmentProcedureManagement): void {
    procedureManagementForms.value[form.appointmentId] = structuredClone(toRaw(form))
    delete procedureManagementDrafts.value[form.appointmentId]

    const appointment = appointments.value.find((item) => item.id === form.appointmentId)
    if (!appointment) return
    if (appointment.status !== 'scheduled' && appointment.status !== 'in-progress') return

    appointment.status = 'completed'
  }

  return {
    appointments,
    procedureManagementForms,
    procedureManagementDrafts,
    selectedDate,
    viewMode,
    appointmentsForSelectedDate,
    navigateDate,
    addAppointment,
    updateAppointment,
    cancelAppointment,
    rescheduleAppointment,
    getProcedureManagementForm,
    saveProcedureManagementDraft,
    saveProcedureManagementForm,
  }
})
