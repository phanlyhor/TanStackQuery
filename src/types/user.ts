import type { Row } from '@tanstack/vue-table'

export interface User {
  id: number
  username: string
  email: string
  location: string
}

export interface ColumnsProps {
  onEdit: (user: User) => void
  onDelete: (user: User) => void
}

export interface UserPayload {
    username: string
    email: string
    location: string
}

export type TableRow = { row: Row<User> }