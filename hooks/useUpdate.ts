import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateTodo } from '@/services/todos'

export function useUpdate() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: updateTodo,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['todos'] })
      qc.invalidateQueries({ queryKey: ['todosArchived'] })
      qc.invalidateQueries({ queryKey: ['completedTodos'] })
    },
  })
}
