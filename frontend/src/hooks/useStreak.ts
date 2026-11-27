import { useEffect, useState } from 'react'
import type { DailyLog } from '@/lib/api'

const KEY = 'bf_streak'

export type StreakState = {
  count: number
  best: number
  lastDate: string | null
}

function load(): StreakState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { count: 0, best: 0, lastDate: null }
    return JSON.parse(raw) as StreakState
  } catch {
    return { count: 0, best: 0, lastDate: null }
  }
}

function save(s: StreakState) {
  localStorage.setItem(KEY, JSON.stringify(s))
}

/** YYYY-MM-DD in local time */
function isoDate(d = new Date()) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function daysBetween(a: string, b: string) {
  return Math.round(
    (new Date(b + 'T00:00:00').getTime() - new Date(a + 'T00:00:00').getTime()) /
      86_400_000,
  )
}

export function useStreak(logs: DailyLog[]) {
  const [streak, setStreak] = useState<StreakState>(load)

  useEffect(() => {
    const today = isoDate()
    const todayLog = logs.find((l) => l.date.slice(0, 10) === today)
    if (!todayLog) return

    const prev = load()
    if (prev.lastDate === today) {
      if (prev.count !== streak.count) setStreak(prev)
      return
    }

    let nextCount = 1
    if (prev.lastDate) {
      const gap = daysBetween(prev.lastDate, today)
      nextCount = gap === 1 && todayLog.episodes === 0 ? prev.count + 1 : 1
    }

    if (todayLog.episodes !== 0) {
      nextCount = 0
    }

    const next: StreakState = {
      count: nextCount,
      best: Math.max(prev.best, nextCount),
      lastDate: today,
    }
    save(next)
    setStreak(next)
  }, [logs])

  return streak
}