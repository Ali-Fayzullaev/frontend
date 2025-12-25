const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api'

export async function apiFetch(
  endpoint: string,
  options: RequestInit = {}
) {
  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('token')
      : null

  const url = `${API_URL}${endpoint}`
  console.log('API Request:', url, { method: options.method || 'GET' })

  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  })

  console.log('API Response:', res.status, res.statusText)

  if (!res.ok) {
    const error = await res.text().then(text => {
      try {
        return JSON.parse(text)
      } catch {
        return { message: text || `HTTP ${res.status}` }
      }
    })
    console.error('API Error:', error)
    throw new Error(error.message || 'API error')
  }

  return res.json()
}
