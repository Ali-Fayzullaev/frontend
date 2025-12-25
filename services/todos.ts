import { apiFetch } from '@/lib/api'

export const getTodos = (params = '') => {
  return apiFetch(`/todos`)
}

export const getTodosArchived = (params = '') => {
  console.log('Fetching archived todos with params:', `/todos?archived=true${params}`)
  return apiFetch(`/todos?archived=true`)
}
export const getCompletedTodos = (params = '') => {
  return apiFetch(`/todos?completed=true`)
}
export const createTodo = (title: string) =>
  apiFetch('/todos', {
    method: 'POST',
    body: JSON.stringify({ title }),
  })

export const deleteTodo = (id: string) =>
  apiFetch(`/todos/${id}`, {
    method: 'DELETE',
  })

  export const updateTodo = ({
  id,
  title,
  archived,
  completed,
}: {
  id: string
  title?: string
  archived?: boolean
  completed?: boolean
}) => {
  const body: any = {}
  if (title !== undefined) body.title = title
  if (archived !== undefined) body.archived = archived
  if (completed !== undefined) body.completed = completed
  return apiFetch(`/todos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(body),
  })
 }
