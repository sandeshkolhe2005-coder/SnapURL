import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

// add auth header automatically when token exists
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export async function shortenUrl(longUrl) {
  const response = await apiClient.post('/api/shorten', { longUrl })
  return response.data
}

// authentication helpers
export async function login(username, password) {
  const res = await apiClient.post('/api/login', { username, password })
  return res.data
}

export async function register(username, password) {
  const res = await apiClient.post('/api/register', { username, password })
  return res.data
}
