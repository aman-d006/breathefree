import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Minus, Plus } from 'lucide-react'
import api from '@/lib/api'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import TriggerSelector from '@/components/TriggerSelector'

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

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-emerald-900">Daily Check‑in</h1>
        <p className="mt-1 text-gray-600">Be honest — every log helps.</p>
      </div>

      <form onSubmit={submit} className="space-y-6">
        <Card>
          <label className="text-sm font-medium text-gray-700">Episodes today</label>
          <div className="mt-3 flex items-center justify-center gap-6">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => setEpisodes(Math.max(0, episodes - 1))}
            >
              <Minus className="h-5 w-5" />
            </Button>
            <span className="w-20 text-center text-5xl font-bold text-emerald-700">
              {episodes}
            </span>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => setEpisodes(episodes + 1)}
            >
              <Plus className="h-5 w-5" />
            </Button>
          </div>
        </Card>

        <Card>
          <label className="text-sm font-medium text-gray-700">What triggered them?</label>
          <div className="mt-3">
            <TriggerSelector selected={triggers} onChange={setTriggers} />
          </div>
        </Card>

        <Card>
          <label className="text-sm font-medium text-gray-700">
            Craving intensity: <span className="text-emerald-600">{craving}/10</span>
          </label>
          <input
            type="range"
            min={1}
            max={10}
            value={craving}
            onChange={(e) => setCraving(Number(e.target.value))}
            className="mt-3 w-full accent-emerald-600"
          />
        </Card>

        {error && <p className="text-sm text-rose-600">{error}</p>}

        <Button type="submit" size="lg" className="w-full" disabled={saving}>
          {saving ? 'Saving…' : 'Save log'}
        </Button>
      </form>
    </div>
  )
}