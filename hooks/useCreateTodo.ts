import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createTodo } from '@/services/todos'

export function useCreateTodo() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['todos'] })
      qc.invalidateQueries({ queryKey: ['todosArchived'] })
      qc.invalidateQueries({ queryKey: ['completedTodos'] })
    },
  })
}
