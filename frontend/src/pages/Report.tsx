import { useEffect, useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from 'recharts'
import api, { type WeeklyReport } from '@/lib/api'
import { Card } from '@/components/ui/Card'
import { Skeleton } from '@/components/Skeleton'

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#14b8a6', '#f43f5e', '#0ea5e9']

export default function Report() {
  const [report, setReport] = useState<WeeklyReport | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get<WeeklyReport>('/report/weekly')
      .then((r) => setReport(r.data))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-4 sm:grid-cols-3">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
        <Skeleton className="h-72" />
      </div>
    )
  }

  if (!report) {
    return <p className="p-6 text-rose-600 dark:text-rose-400">Could not load report.</p>
  }

  const lineData = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => ({
    day,
    episodes: report.episodes_by_day[day] ?? 0,
  }))

  const pieData = Object.entries(report.trigger_counts).map(([name, value]) => ({
    name: name.replace('_', ' '),
    value,
  }))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Weekly Report</h1>
        <p className="mt-1 text-muted-foreground">Your last 7 days, at a glance.</p>
      </div>

      {/* Top Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="text-center">
          <p className="text-sm text-muted-foreground">Total episodes</p>
          <p className="mt-2 text-4xl font-bold text-emerald-700 dark:text-emerald-500">
            {report.total_episodes}
          </p>
        </Card>
        <Card className="text-center">
          <p className="text-sm text-muted-foreground">Avg craving</p>
          <p className="mt-2 text-4xl font-bold text-amber-600 dark:text-amber-400">
            {report.avg_craving.toFixed(1)}
          </p>
        </Card>
        <Card className="text-center">
          <p className="text-sm text-muted-foreground">SOS success</p>
          <p className="mt-2 text-4xl font-bold text-blue-600 dark:text-blue-400">
            {report.sos_total ? `${report.sos_helped}/${report.sos_total}` : '—'}
          </p>
        </Card>
      </div>

      {/* Episodes Line Chart */}
      <Card>
        <h2 className="text-lg font-semibold text-foreground">Episodes over the week</h2>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border" />
              <XAxis dataKey="day" stroke="currentColor" className="text-muted-foreground text-xs" />
              <YAxis stroke="currentColor" className="text-muted-foreground text-xs" allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '0.5rem',
                  color: 'hsl(var(--foreground))',
                }}
                itemStyle={{ color: 'hsl(var(--foreground))' }}
              />
              <Line
                type="monotone"
                dataKey="episodes"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ r: 6, fill: '#10b981' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Triggers Pie Chart */}
        <Card>
          <h2 className="text-lg font-semibold text-foreground">Trigger breakdown</h2>
          {pieData.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">No triggers logged yet.</p>
          ) : (
            <div className="mt-2 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '0.5rem',
                      color: 'hsl(var(--foreground))',
                    }}
                    itemStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        {/* Progress Ring */}
        <Card className="flex flex-col items-center justify-center">
          <h2 className="text-lg font-semibold text-foreground">Progress score</h2>
          <div className="relative mt-4 h-40 w-40">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r="44" stroke="hsl(var(--muted))" strokeWidth="10" fill="none" />
              <circle
                cx="50"
                cy="50"
                r="44"
                stroke="#10b981"
                strokeWidth="10"
                fill="none"
                strokeDasharray={`${report.progress_score * 2.76} 276`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-emerald-600 dark:text-emerald-500">
              {report.progress_score}
            </span>
          </div>
          <p className="mt-3 text-center text-sm text-muted-foreground">
            {report.progress_score >= 80
              ? 'Excellent progress — keep it up!'
              : report.progress_score >= 50
                ? 'Good progress. Stay consistent.'
                : 'Every day is a fresh start.'}
          </p>
        </Card>
      </div>
    </div>
  )
}