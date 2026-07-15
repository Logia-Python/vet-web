const WORKDAY_START_HOUR = 8
const WORKDAY_END_HOUR = 19
const APPOINTMENT_DURATION_MINUTES = 30

export interface SelectOption {
  value: string
  label: string
}

export interface TimeWindow {
  start: number
  end: number
}

export function createDate(date: string): Date {
  return new Date(`${date}T00:00:00`)
}

export function toDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function dateOffset(days: number, from = new Date()): string {
  const date = new Date(from)
  date.setDate(date.getDate() + days)
  return toDateKey(date)
}

export function startOfWeek(date: Date): Date {
  const start = new Date(date)
  const day = start.getDay()
  start.setDate(start.getDate() + (day === 0 ? -6 : 1 - day))
  return start
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

export function timeToMinutes(time: string): number {
  const [hour, minute] = time.split(':').map(Number)
  return hour * 60 + minute
}

export function minutesToTime(minutes: number): string {
  const hour = Math.floor(minutes / 60) % 24
  const minute = minutes % 60
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
}

export function getEndTime(startTime: string): string {
  return minutesToTime(timeToMinutes(startTime) + APPOINTMENT_DURATION_MINUTES)
}

export function createTimeSlots(): string[] {
  const slots: string[] = []

  for (let hour = WORKDAY_START_HOUR; hour < WORKDAY_END_HOUR; hour++) {
    slots.push(`${String(hour).padStart(2, '0')}:00`)
    slots.push(`${String(hour).padStart(2, '0')}:30`)
  }

  return slots
}

export function createTimeOptions(): SelectOption[] {
  return createTimeSlots().map((slot) => ({ value: slot, label: slot }))
}
