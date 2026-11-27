import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PushToggle from '@/components/PushToggle'
import {
  Leaf,
  Flame,
  Activity,
  Target,
  LifeBuoy,
  PlusCircle,
  PiggyBank,
  Trophy,
} from 'lucide-react'
import api, { type DailyLog, type User } from '@/lib/api'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useStreak } from '@/hooks/useStreak'
import { useSavings } from '@/hooks/useSavings'

export default function Dashboard() {
  const user: User | null = JSON.parse(localStorage.getItem('bf_user') || 'null')
  const [logs, setLogs] = useState<DailyLog[]>([])

  useEffect(() => {
    api.get<DailyLog[]>('/tracking/').then((r) => setLogs(r.data)).catch(() => {})
  }, [])

  const today = logs[0]
  const weekLogs = logs.filter(
    (l) => new Date(l.date).getTime() > Date.now() - 7 * 86_400_000,
  )
  const totalWeek = weekLogs.reduce((s, l) => s + l.episodes, 0)
  const streak = useStreak(logs)
  const savings = useSavings(totalWeek)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Welcome back, {user?.name?.split(' ')[0] ?? 'friend'} 🌱
        </h1>
        <p className="mt-1 text-muted-foreground">Small steps every day. You've got this.</p>
        <div className="mt-3">
          <PushToggle />
        </div>
      </div>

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
            {logs.length
              ? (logs.reduce((s, l) => s + l.craving_intensity, 0) / logs.length).toFixed(1)
              : '—'}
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
          </div>
          <p className="mt-2 text-3xl font-bold text-emerald-600">₹{savings.saved}</p>
          <p className="text-xs text-muted-foreground">this week</p>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-foreground">Feeling a craving?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Tap SOS and get a 2‑minute activity personalised for you.
          </p>
          <Link to="/sos">
            <Button className="mt-4 w-full" size="lg">
              <LifeBuoy className="h-4 w-4" /> Open Craving SOS
            </Button>
          </Link>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-foreground">Log today</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Record episodes, triggers, and craving intensity for today.
          </p>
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
          <p className="mt-2 text-sm text-muted-foreground">
            No logs yet. Start by tracking today.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-border">
            {logs.slice(0, 5).map((l) => (
              <li key={l.id} className="flex items-center justify-between py-2 text-sm">
                <span className="text-muted-foreground">
                  {new Date(l.date).toLocaleDateString()}
                </span>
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