export type UserRole = 'admin' | 'vet' | 'reception'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  createdAt: string
}
