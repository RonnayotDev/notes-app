const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('token')

  const res = await fetch(API_URL + path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  const data = await res.json().catch(() => ({}))

  if (res.status === 401 && token) {
    localStorage.removeItem('token')
    window.location.href = '/login'
  }

  if (!res.ok) {
    throw new Error(data.message || 'เกิดข้อผิดพลาด')
  }

  return data as T
}