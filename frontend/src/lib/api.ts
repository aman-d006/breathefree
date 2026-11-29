import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('bf_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('bf_token')
      localStorage.removeItem('bf_user')
      if (window.location.pathname !== '/login' && window.location.pathname !== '/') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(err)
  },
)

export default api

// --- Types ---

export type User = {
  id: number
  email: string
  name: string
  age: number
  interests: string[]
  cigs_per_day_before: number
  price_per_cig: number
}

export type DailyLog = {
  id: number
  date: string
  episodes: number
  triggers: string[]
  craving_intensity: number
}

export type Activity = {
  type: string
  title: string
  duration: number
  content: string
}

export type WeeklyReport = {
  total_episodes: number
  avg_craving: number
  episodes_by_day: Record<string, number>
  trigger_counts: Record<string, number>
  sos_helped: number
  sos_total: number
  progress_score: number
}

export const TRIGGERS = [
  'stress',
  'boredom',
  'social',
  'after_meal',
  'coffee',
  'driving',
  'alcohol',
  'habit',
  'anxiety',
  'anger',
  'fatigue',
  'celebration',
] as const

export const INTERESTS = [
  'gaming',
  'fitness',
  'art',
  'reading',
  'music',
  'nature',
] as const