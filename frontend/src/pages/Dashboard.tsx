import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Flame, Activity, Target, LifeBuoy, PlusCircle, PiggyBank, Trophy, Info,
} from 'lucide-react'
import api, { type DailyLog, type User } from '@/lib/api'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useStreak } from '@/hooks/useStreak'
import { useSavings } from '@/hooks/useSavings'

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('bf_user')
    return stored ? JSON.parse(stored) : null
  })
  const [logs, setLogs] = useState<DailyLog[]>([])

  useEffect(() => {
    api.get<DailyLog[]>('/tracking/').then((r) => setLogs(r.data)).catch(() => {})
    api.get<User>('/auth/me').then((r) => {
      setUser(r.data)
      localStorage.setItem('bf_user', JSON.stringify(r.data))
    }).catch(() => {})
  }, [])

  const todayIso = new Date().toISOString().slice(0, 10)
  const today = logs.find((l) => l.date.slice(0, 10) === todayIso)
  const weekLogs = logs.filter((l) => new Date(l.date).getTime() > Date.now() - 7 * 86_400_000)
  const totalWeek = weekLogs.reduce((s, l) => s + l.episodes, 0)
  const streak = useStreak(logs)
  const savings = useSavings({
    episodesThisWeek: totalWeek,
    baselinePerDay: user?.cigs_per_day_before ?? 10,
    pricePerCig: user?.price_per_cig ?? 20,
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Welcome back, {user?.name?.split(' ')[0] ?? 'friend'} 🌱
        </h1>
        <p className="mt-1 text-muted-foreground">Small steps every day. You've got this.</p>
      </div>

      {/* NEW: Onboarding Empty State */}
      {logs.length === 0 && (
        <Card className="border-primary/30 bg-primary/5">
          <h2 className="text-lg font-semibold text-foreground">Welcome to Let'sUnhook 👋</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Start by logging today — it takes 30 seconds. You'll see your streak and savings grow.
          </p>
          <Link to="/track">
            <Button className="mt-4">Log your first day</Button>
          </Link>
        </Card>
      )}

      <div className="grid gap-4 grid-cols-2 lg:grid-cols-5">
        <Card>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Flame className="h-4 w-4 text-orange-500" /> Today
          </div>
          <p className="mt-2 text-3xl font-bold text-primary">{today?.episodes ?? 0}</p>
          <p className="text-xs text-muted-foreground">episodes</p>
        </Card>
        <Card>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Activity className="h-4 w-4 text-blue-500" /> Week
          </div>
          <p className="mt-2 text-3xl font-bold text-blue-600">{totalWeek}</p>
          <p className="text-xs text-muted-foreground">episodes</p>
        </Card>
        <Card>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Target className="h-4 w-4 text-rose-500" /> Craving
          </div>
          <p className="mt-2 text-3xl font-bold text-rose-600">
            {logs.length ? (logs.reduce((s, l) => s + l.craving_intensity, 0) / logs.length).toFixed(1) : '—'}
          </p>
          <p className="text-xs text-muted-foreground">avg / 10</p>
        </Card>
        <Card>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Trophy className="h-4 w-4 text-amber-500" /> Streak
          </div>
          <p className="mt-2 text-3xl font-bold text-primary">{streak.count}</p>
          <p className="text-xs text-muted-foreground">best {streak.best}</p>
        </Card>
        <Card className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <PiggyBank className="h-4 w-4 text-emerald-500" /> Saved
            {savings.isPlaceholder && (
              <span title="Using default baseline — personalize in your profile">
                <Info className="h-3 w-3 text-muted-foreground" />
              </span>
            )}
          </div>
          <p className="mt-2 text-3xl font-bold text-emerald-600">₹{savings.saved}</p>
          <p className="text-xs text-muted-foreground">{savings.avoided} avoided · ₹{user?.price_per_cig ?? 20}/cig</p>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-foreground">Feeling a craving?</h2>
          <p className="mt-1 text-sm text-muted-foreground">Tap SOS and get a 2‑minute activity personalised for you.</p>
          <Link to="/sos">
            <Button className="mt-4 w-full" size="lg">
              <LifeBuoy className="h-4 w-4" /> Open Craving SOS
            </Button>
          </Link>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-foreground">Log today</h2>
          <p className="mt-1 text-sm text-muted-foreground">Record episodes, triggers, and craving intensity for today.</p>
          <Link to="/track">
            <Button variant="outline" className="mt-4 w-full" size="lg">
              <PlusCircle className="h-4 w-4" /> Add today's log
            </Button>
          </Link>
        </Card>
      </div>

      <Card>
        <h2 className="text-lg font-semibold text-foreground">Recent activity</h2>
        {logs.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">No logs yet. Start by tracking today.</p>
        ) : (
          <ul className="mt-3 divide-y divide-border">
            {logs.slice(0, 5).map((l) => (
              <li key={l.id} className="flex items-center justify-between py-2 text-sm">
                <span className="text-muted-foreground">{new Date(l.date).toLocaleDateString()}</span>
                <span className="font-medium text-foreground">
                  {l.episodes} episode{l.episodes !== 1 && 's'} · craving {l.craving_intensity}/10
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}