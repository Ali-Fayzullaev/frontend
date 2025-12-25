'use client'

import { useCompletedTodos, useTodos } from '@/hooks/useTodos'
import { useCreateTodo } from '@/hooks/useCreateTodo'
import { useAuth } from '@/hooks/useAuth'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useDeleted} from '@/hooks/useDeleted'
import { useUpdate } from '@/hooks/useUpdate'
import { useTodosArchived } from '@/hooks/useTodos'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { 
  Plus, 
  LogOut, 
  Trash2, 
  Edit3, 
  CheckCircle2, 
  Circle, 
  Archive, 
  ArchiveRestore,
  User,
  Calendar,
  Clock,
  ListTodo
} from 'lucide-react'

export default function TodosPage() {
  const { data, isLoading, error } = useTodos('?page=1&limit=5')
  const { data: archivedData, isLoading: archivedLoading, error: archivedError } = useTodosArchived("/todos?archived=true")
  const { data: completedData, isLoading: completedLoading, error: completedError } = useCompletedTodos("?completed=true")
  const createTodo = useCreateTodo()
  const deleteTodo = useDeleted()
  const updateTodo = useUpdate()
  const { user, logout } = useAuth()
  const [title, setTitle] = useState('')
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  const handleDelete = (id: string) => {
    deleteTodo.mutate(id)
  }

  const handleUpdate = (id: string) => {
    const newTitle = prompt('Введите новое название задачи:')
    if (newTitle) {
      updateTodo.mutate({id, title: newTitle})
    }
  }

const handleUnArchived = (id: string) => {
  updateTodo.mutate({ id, archived: false })
}
const handleArchived = (id: string) => {
  updateTodo.mutate({ id, archived: true })
}

const handleCompleted = (id: string) => {
  console.log('Completing todo with id:', id)
  updateTodo.mutate({ id, completed: true })
}


  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="flex flex-col items-center space-y-4">
        <Clock className="h-8 w-8 animate-spin text-blue-600" />
        <div className="text-lg font-medium text-gray-700">Загрузка задач...</div>
      </div>
    </div>
  )

  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-pink-100">
      <Card className="max-w-md w-full mx-4">
        <CardContent className="flex flex-col items-center space-y-4 py-8">
          <div className="rounded-full bg-red-100 p-3">
            <Trash2 className="h-8 w-8 text-red-600" />
          </div>
          <div className="text-lg font-medium text-red-800">Ошибка загрузки задач</div>
          <p className="text-sm text-red-600 text-center">Проверьте подключение к интернету и попробуйте снова</p>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Навигация */}
      <nav className="backdrop-blur-md bg-white/80 border-b border-white/20 shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 p-2">
                <ListTodo className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  TaskMaster Pro
                </h1>
                <p className="text-xs text-gray-500">Управляйте задачами легко</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-2 bg-white/50 rounded-full px-3 py-1 backdrop-blur-sm">
                <User className="h-4 w-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">{user?.email}</span>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="bg-white/50 backdrop-blur-sm border-white/20 hover:bg-white/80"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Выйти
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Основной контент */}
      <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Форма добавления задачи */}
        <Card className="mb-8 bg-white/70 backdrop-blur-md border-white/20 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Plus className="h-6 w-6 text-blue-600" />
              <span>Добавить новую задачу</span>
            </CardTitle>
            <CardDescription>
              Что планируете сделать сегодня?
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (title.trim()) {
                  createTodo.mutate(title)
                  setTitle('')
                }
              }}
              className="flex gap-3"
            >
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Например: Купить продукты, написать отчет..."
                className="flex-1 bg-white/50 border-white/30 focus:bg-white/80 transition-all"
              />
              <Button
                type="submit"
                disabled={createTodo.isPending || !title.trim()}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg"
              >
                <Plus className="h-4 w-4 mr-2" />
                {createTodo.isPending ? 'Добавление...' : 'Добавить'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Сетка карточек */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Активные задачи */}
          <div className="lg:col-span-1">
            <Card className="bg-white/70 backdrop-blur-md border-white/20 shadow-xl h-fit">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Circle className="h-5 w-5 text-orange-500" />
                    <span>Активные</span>
                  </div>
                  <Badge variant="outline">{data?.todos?.length || 0}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {data?.todos?.length > 0 ? (
                    data.todos.map((todo: any) => (
                      <div
                        key={todo._id}
                        className="group p-4 bg-white/50 border border-white/30 rounded-lg hover:bg-white/80 hover:shadow-md transition-all"
                      >
                        <div className="flex items-start justify-between space-x-3">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {todo.title}
                            </p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Calendar className="h-3 w-3 text-gray-400" />
                              <span className="text-xs text-gray-500">
                                {new Date(todo.createdAt || Date.now()).toLocaleDateString('ru-RU')}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => handleCompleted(todo._id)}
                              className="h-7 w-7 text-green-600 hover:text-green-700 hover:bg-green-50"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => handleUpdate(todo._id)}
                              className="h-7 w-7 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                            >
                              <Edit3 className="h-4 w-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => handleArchived(todo._id)}
                              className="h-7 w-7 text-gray-600 hover:text-gray-700 hover:bg-gray-50"
                            >
                              <Archive className="h-4 w-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => handleDelete(todo._id)}
                              className="h-7 w-7 text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <Circle className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-sm text-gray-500">Нет активных задач</p>
                      <p className="text-xs text-gray-400 mt-1">Добавьте первую задачу выше</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Завершённые задачи */}
          <div className="lg:col-span-1">
            <Card className="bg-white/70 backdrop-blur-md border-white/20 shadow-xl h-fit">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <span>Завершённые</span>
                  </div>
                  <Badge variant="default">{completedData?.todos?.length || 0}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {completedData?.todos?.length > 0 ? (
                    completedData.todos.map((todo: any) => (
                      <div
                        key={todo._id}
                        className="group p-4 bg-green-50/50 border border-green-200/30 rounded-lg hover:bg-green-50/80 transition-all"
                      >
                        <div className="flex items-start justify-between space-x-3">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-700 line-through truncate">
                              {todo.title}
                            </p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Calendar className="h-3 w-3 text-gray-400" />
                              <span className="text-xs text-gray-500">
                                Завершено {new Date(todo.updatedAt || Date.now()).toLocaleDateString('ru-RU')}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => handleDelete(todo._id)}
                              className="h-7 w-7 text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <CheckCircle2 className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-sm text-gray-500">Нет завершённых задач</p>
                      <p className="text-xs text-gray-400 mt-1">Выполните свою первую задачу</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Архивированные задачи */}
          <div className="lg:col-span-1">
            <Card className="bg-white/70 backdrop-blur-md border-white/20 shadow-xl h-fit">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Archive className="h-5 w-5 text-gray-500" />
                    <span>Архив</span>
                  </div>
                  <Badge variant="secondary">{archivedData?.todos?.length || 0}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {archivedData?.todos?.length > 0 ? (
                    archivedData.todos.map((todo: any) => (
                      <div
                        key={todo._id}
                        className="group p-4 bg-gray-50/50 border border-gray-200/30 rounded-lg hover:bg-gray-50/80 transition-all"
                      >
                        <div className="flex items-start justify-between space-x-3">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-600 truncate">
                              {todo.title}
                            </p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Archive className="h-3 w-3 text-gray-400" />
                              <span className="text-xs text-gray-500">
                                В архиве с {new Date(todo.updatedAt || Date.now()).toLocaleDateString('ru-RU')}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => handleUnArchived(todo._id)}
                              className="h-7 w-7 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                            >
                              <ArchiveRestore className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <Archive className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-sm text-gray-500">Архив пуст</p>
                      <p className="text-xs text-gray-400 mt-1">Архивированные задачи появятся здесь</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
