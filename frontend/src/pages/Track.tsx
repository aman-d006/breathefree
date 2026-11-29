import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Minus, Plus, CheckCircle2 } from 'lucide-react'
import api from '@/lib/api'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import TriggerSelector from '@/components/TriggerSelector'
import { cn } from '@/lib/utils'

export default function Track() {
  const navigate = useNavigate()
  const [episodes, setEpisodes] = useState(0)
  const [triggers, setTriggers] = useState<string[]>([])
  const [craving, setCraving] = useState(5)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      await api.post('/tracking/', {
        episodes,
        triggers,
        craving_intensity: craving,
      })
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.detail ?? 'Could not save log')
    } finally {
      setSaving(false)
    }
  }

  const cravingColor = craving >= 7 ? 'text-rose-500' : craving >= 4 ? 'text-amber-500' : 'text-emerald-500'

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Daily Check-in</h1>
        <p className="mt-1 text-muted-foreground">Be honest — every log helps you understand your patterns.</p>
      </div>

      <form onSubmit={submit} className="space-y-6">
        {/* Episodes Counter */}
        <Card className="text-center py-8 border-border shadow-sm">
          <label className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Episodes Today</label>
          <div className="mt-6 flex items-center justify-center gap-8">
            <button
              type="button"
              onClick={() => setEpisodes(Math.max(0, episodes - 1))}
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-border bg-card hover:bg-muted active:scale-95 transition-all"
            >
              <Minus className="h-6 w-6 text-foreground" />
            </button>
            <span className="w-24 text-center text-6xl font-black text-foreground tracking-tighter">
              {episodes}
            </span>
            <button
              type="button"
              onClick={() => setEpisodes(episodes + 1)}
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-primary bg-primary/10 hover:bg-primary/20 active:scale-95 transition-all"
            >
              <Plus className="h-6 w-6 text-primary" />
            </button>
          </div>
        </Card>

        {/* Triggers */}
        <Card>
          <label className="text-sm font-semibold text-foreground">What triggered them?</label>
          <div className="mt-4">
            <TriggerSelector selected={triggers} onChange={setTriggers} />
          </div>
        </Card>

        {/* Craving Slider */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <label className="text-sm font-semibold text-foreground">Craving Intensity</label>
            <span className={cn("text-2xl font-bold", cravingColor)}>{craving}/10</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={craving}
            onChange={(e) => setCraving(Number(e.target.value))}
            className="w-full accent-primary h-2 rounded-lg appearance-none cursor-pointer bg-muted"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-2 px-1">
            <span>Mild</span>
            <span>Unbearable</span>
          </div>
        </Card>

        {error && <p className="text-sm text-rose-600 bg-rose-500/10 p-3 rounded-lg">{error}</p>}

        <Button type="submit" size="lg" className="w-full h-14 text-lg shadow-lg" disabled={saving}>
          {saving ? 'Saving…' : <><CheckCircle2 className="mr-2 h-5 w-5" /> Save Log</>}
        </Button>
      </form>
    </div>
  )
}