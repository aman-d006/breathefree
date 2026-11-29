import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Flame, Activity, Target, LifeBuoy, PlusCircle, PiggyBank, Trophy, Info, ArrowRight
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
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Welcome back, {user?.name?.split(' ')[0] ?? 'friend'} 🌱
          </h1>
          <p className="mt-1 text-muted-foreground">
            Small steps every day. You've got this.
          </p>
        </div>
        <Link to="/track">
          <Button className="rounded-full shadow-sm">
            <PlusCircle className="mr-2 h-4 w-4" /> Log Today's Craving
          </Button>
        </Link>
      </div>

      {/* Onboarding Empty State */}
      {logs.length === 0 && (
        <Card className="border-primary/30 bg-primary/5">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-primary/20 p-3 hidden sm:block">
              <SparklesIcon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Welcome to Let'sUnhook 👋</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Start by logging today — it takes 30 seconds. You'll see your streak and savings grow.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-5">
        <Card className="hover:border-orange-500/30 transition-colors">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">Today</p>
            <Flame className="h-4 w-4 text-orange-500" />
          </div>
          <p className="mt-3 text-3xl font-bold text-foreground">{today?.episodes ?? 0}</p>
          <p className="text-xs text-muted-foreground mt-1">episodes logged</p>
        </Card>

        <Card className="hover:border-blue-500/30 transition-colors">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">This Week</p>
            <Activity className="h-4 w-4 text-blue-500" />
          </div>
          <p className="mt-3 text-3xl font-bold text-foreground">{totalWeek}</p>
          <p className="text-xs text-muted-foreground mt-1">total episodes</p>
        </Card>

        <Card className="hover:border-rose-500/30 transition-colors">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">Avg Craving</p>
            <Target className="h-4 w-4 text-rose-500" />
          </div>
          <p className="mt-3 text-3xl font-bold text-foreground">
            {logs.length ? (logs.reduce((s, l) => s + l.craving_intensity, 0) / logs.length).toFixed(1) : '—'}
          </p>
          <p className="text-xs text-muted-foreground mt-1">out of 10</p>
        </Card>

        <Card className="hover:border-amber-500/30 transition-colors">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">Streak</p>
            <Trophy className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-3 text-3xl font-bold text-primary">{streak.count}</p>
          <p className="text-xs text-muted-foreground mt-1">best {streak.best} days</p>
        </Card>

        <Card className="col-span-2 lg:col-span-1 border-emerald-500/20 bg-emerald-500/5 hover:border-emerald-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">Saved</p>
            <PiggyBank className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-3 text-3xl font-black text-emerald-600 dark:text-emerald-400">₹{savings.saved}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {savings.avoided} cigs avoided
          </p>
        </Card>
      </div>

      {/* Action Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="relative overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-700 text-white border-none">
          <div className="relative z-10">
            <h2 className="text-xl font-bold">Feeling a craving?</h2>
            <p className="mt-1 text-emerald-50 text-sm max-w-[250px]">
              Tap SOS and get a 2-minute activity personalised for you.
            </p>
            <Link to="/sos">
              <Button variant="secondary" className="mt-6 bg-white text-emerald-800 hover:bg-emerald-50">
                <LifeBuoy className="mr-2 h-4 w-4" /> Open Craving SOS
              </Button>
            </Link>
          </div>
          <LifeBuoy className="absolute -bottom-4 -right-4 h-32 w-32 text-emerald-500/20 rotate-12" />
        </Card>

        <Card>
          <h2 className="text-xl font-bold text-foreground">Recent Activity</h2>
          {logs.length === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">No logs yet. Start by tracking today.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {logs.slice(0, 4).map((l) => (
                <li key={l.id} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {new Date(l.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                  </span>
                  <span className="font-medium text-foreground bg-muted px-2 py-1 rounded-md text-xs">
                    {l.episodes} ep · {l.craving_intensity}/10
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  )
}

function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  )
}