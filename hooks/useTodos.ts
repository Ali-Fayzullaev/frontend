import { useQuery } from '@tanstack/react-query'
import { getTodos } from '@/services/todos'
import { getTodosArchived } from '@/services/todos'
import { getCompletedTodos } from '@/services/todos'

export function useTodos(params = '') {
  return useQuery({
    queryKey: ['todos', params],
    queryFn: () => getTodos(params),
  })
}

export function useCompletedTodos(params = '') {
  return useQuery({
    queryKey: ['completedTodos', params],
    queryFn: () => getCompletedTodos(params),
  })
}

export function useTodosArchived(params = '') {
  return useQuery({
    queryKey: ['todosArchived', params],
    queryFn: () => getTodosArchived(params),
  })
}