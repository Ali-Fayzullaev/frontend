import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteTodo } from '@/services/todos'

export function useDeleted() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['todos'] })
      qc.invalidateQueries({ queryKey: ['todosArchived'] })
      qc.invalidateQueries({ queryKey: ['completedTodos'] })
    },
  })
}
