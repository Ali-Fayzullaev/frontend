'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { authService } from '@/services/auth'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = () => {
      const authenticated = authService.isAuthenticated()
      console.log('ProtectedRoute: checking auth:', authenticated)
      setIsAuthenticated(authenticated)
      
      if (!authenticated) {
        console.log('ProtectedRoute: not authenticated, redirecting to login')
        router.push('/login')
      } else {
        console.log('ProtectedRoute: authenticated, showing content')
      }
      
      setIsLoading(false)
    }

    checkAuth()
    
    // Добавляем слушатель на изменения в localStorage
    const handleStorageChange = () => {
      console.log('ProtectedRoute: storage changed, rechecking auth')
      checkAuth()
    }
    
    // Слушаем изменения в localStorage из других вкладок
    window.addEventListener('storage', handleStorageChange)
    
    // Создаем кастомное событие для изменений в текущей вкладке
    const handleAuthChange = () => {
      console.log('ProtectedRoute: auth change event received')
      checkAuth()
    }
    
    window.addEventListener('authChange', handleAuthChange)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('authChange', handleAuthChange)
    }
  }, [router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Проверка авторизации...</div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return <>{children}</>
}