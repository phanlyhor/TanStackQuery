import { h } from 'vue'
import type { ColumnsProps , TableRow } from '../types/user'

export const createColumns = ({ onEdit, onDelete }: ColumnsProps) => [
  {
    accessorKey: 'id',
    header: 'ID'
  },
  {
    accessorKey: 'username',
    header: 'USERNAME'
  },
  {
    accessorKey: 'email',
    header: 'EMAIL'
  },
  {
    accessorKey: 'location',
    header: 'LOCATION'
  },
  {
    id: 'actions',
    header: 'ACTIONS',
    cell: ({ row }: TableRow) => {
      return h('div', { class: 'flex gap-2' }, [
        h(
          'button',
          {
            class: 'px-2 py-1 text-sm bg-yellow-500 text-white rounded cursor-pointer',
            onClick: () => onEdit(row.original)
          },
          'Edit'
        ),

        h(
          'button',
          {
            class: 'px-2 py-1 text-sm bg-red-500 text-white rounded cursor-pointer',
            onClick: () => onDelete(row.original)
          },
          'Delete'
        )
      ])
    }
  }
]