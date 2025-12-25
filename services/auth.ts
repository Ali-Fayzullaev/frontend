import { apiFetch } from '@/lib/api'

export interface User {
  id: string
  email: string
}

export interface LoginData {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
}

export interface AuthResponse {
  user: User
  token: string
}

export const authService = {
  async login(data: LoginData): Promise<AuthResponse> {
    console.log('Login attempt:', { email: data.email })
    
    const response = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    })
    
    console.log('Login response:', response)
    
    if (response.token) {
      // Сохраняем в localStorage
      localStorage.setItem('token', response.token)
      localStorage.setItem('user', JSON.stringify(response.user))
      
      // Сохраняем в cookie для middleware
      document.cookie = `token=${response.token}; path=/; max-age=604800` // 7 дней
      
      // Отправляем событие об изменении аутентификации
      window.dispatchEvent(new Event('authChange'))
      
      console.log('Token saved successfully')
    } else {
      console.error('No token in response')
    }
    
    return response
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    })
    
    // После регистрации делаем автоматический вход
    return await this.login({ email: data.email, password: data.password })
  },

  logout(): void {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    // Удаляем cookie
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT'
    
    // Отправляем событие об изменении аутентификации
    window.dispatchEvent(new Event('authChange'))
  },

  // Новая функция для полной очистки
  clearAuth(): void {
    // Очищаем localStorage
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    
    // Очищаем все возможные cookies
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT'
    document.cookie = 'token=; path=/; domain=localhost; expires=Thu, 01 Jan 1970 00:00:01 GMT'
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:01 GMT'
    
    // Отправляем событие об изменении аутентификации
    window.dispatchEvent(new Event('authChange'))
    
    console.log('All auth data cleared')
  },

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token')
  },
}