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
      <div className="space-y-6 animate-in fade-in duration-500">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-4 sm:grid-cols-3">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
        <Skeleton className="h-80" />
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
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Weekly Report</h1>
        <p className="mt-1 text-muted-foreground">Your last 7 days, at a glance.</p>
      </div>

      {/* Top Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="text-center py-8">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Total Episodes</p>
          <p className="mt-2 text-5xl font-black text-emerald-600 dark:text-emerald-400">
            {report.total_episodes}
          </p>
        </Card>
        <Card className="text-center py-8">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Avg Craving</p>
          <p className="mt-2 text-5xl font-black text-amber-600 dark:text-amber-400">
            {report.avg_craving.toFixed(1)}
          </p>
        </Card>
        <Card className="text-center py-8">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">SOS Success</p>
          <p className="mt-2 text-5xl font-black text-blue-600 dark:text-blue-400">
            {report.sos_total ? `${report.sos_helped}/${report.sos_total}` : '—'}
          </p>
        </Card>
      </div>

      {/* Episodes Line Chart */}
      <Card className="pb-2">
        <h2 className="text-lg font-bold text-foreground">Episodes over the week</h2>
        <div className="mt-6 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border/50" vertical={false} />
              <XAxis dataKey="day" stroke="currentColor" className="text-muted-foreground text-xs" tickLine={false} axisLine={false} dy={10} />
              <YAxis stroke="currentColor" className="text-muted-foreground text-xs" allowDecimals={false} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '0.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                itemStyle={{ color: 'hsl(var(--foreground))', fontWeight: 'bold' }}
                cursor={{ stroke: 'hsl(var(--muted-foreground))', strokeWidth: 1, strokeDasharray: '3 3' }}
              />
              <Line
                type="monotone"
                dataKey="episodes"
                stroke="#10b981"
                strokeWidth={4}
                dot={{ r: 6, fill: '#10b981', strokeWidth: 2, stroke: 'hsl(var(--background))' }}
                activeDot={{ r: 8, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Triggers Pie Chart (Donut Style) */}
        <Card>
          <h2 className="text-lg font-bold text-foreground">Trigger breakdown</h2>
          {pieData.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">No triggers logged yet.</p>
          ) : (
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                  >
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="hsl(var(--card))" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '0.5rem',
                    }}
                    itemStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        {/* Progress Ring */}
        <Card className="flex flex-col items-center justify-center py-10">
          <h2 className="text-lg font-bold text-foreground mb-6">Progress score</h2>
          <div className="relative h-48 w-48">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r="44" stroke="hsl(var(--muted))" strokeWidth="8" fill="none" />
              <circle
                cx="50"
                cy="50"
                r="44"
                stroke="#10b981"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${report.progress_score * 2.76} 276`}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-5xl font-black text-emerald-600 dark:text-emerald-400">
              {report.progress_score}
            </span>
          </div>
          <p className="mt-6 text-center text-sm font-medium text-muted-foreground max-w-[200px]">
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