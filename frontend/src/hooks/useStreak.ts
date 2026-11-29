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

export function useStreak(logs: DailyLog[]) {
  const [streak, setStreak] = useState<StreakState>(load)

  useEffect(() => {
    if (!logs) return

    const today = isoDate()
    // Find if there is a log for today
    const todayLog = logs.find((l) => l.date.slice(0, 10) === today)
    
    // If no log for today, the streak is effectively "paused" at whatever it was
    if (!todayLog) return

    const prev = load()
    
    // If we already credited today, just ensure state matches
    if (prev.lastDate === today) {
      setStreak(prev)
      return
    }

    // Determine new streak count
    let nextCount = 1
    if (todayLog.episodes !== 0) {
      // If they logged an episode today, streak is broken
      nextCount = 0
    } else if (prev.lastDate) {
      // Check if yesterday was logged
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      const yesterdayIso = isoDate(yesterday)
      
      if (prev.lastDate === yesterdayIso) {
        nextCount = prev.count + 1
      }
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