import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, CheckCircle2, RefreshCw } from 'lucide-react'
import api, { type Activity } from '@/lib/api'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import TriggerSelector from '@/components/TriggerSelector'

type Meme = { title: string; url: string; postLink: string }

export default function SOS() {
  const [trigger, setTrigger] = useState<string>('')
  const [cravingBefore, setCravingBefore] = useState(8)
  const [activity, setActivity] = useState<Activity | null>(null)
  const [meme, setMeme] = useState<Meme | null>(null)
  const [cravingAfter, setCravingAfter] = useState(4)
  const [done, setDone] = useState(false)
  const [helped, setHelped] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(false)
  const [memeLoading, setMemeLoading] = useState(false)

  const fetchMeme = async () => {
    setMemeLoading(true)
    try {
      const res = await fetch('https://meme-api.com/gimme')
      const data = await res.json()
      setMeme({ title: data.title, url: data.url, postLink: data.postLink })
    } catch {
      setMeme(null)
    } finally {
      setMemeLoading(false)
    }
  }

  useEffect(() => {
    if (activity?.type === 'meme') void fetchMeme()
  }, [activity])

  const getActivity = async () => {
    setLoading(true)
    try {
      const { data } = await api.post<Activity>('/sos/recommend', {
        trigger,
        craving_before: cravingBefore,
        craving_after: cravingBefore,
      })
      setActivity(data)
    } finally {
      setLoading(false)
    }
  }

  const complete = async () => {
    const { data } = await api.post('/sos/complete', {
      trigger,
      craving_before: cravingBefore,
      craving_after: cravingAfter,
    })
    setHelped(data.helped)
    setDone(true)
  }

  if (done) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 text-center">
        <Card className="p-10">
          <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-500" />
          <h1 className="mt-4 text-2xl font-bold text-foreground">
            {helped ? 'You beat the craving 🌱' : 'That’s okay — try again next time'}
          </h1>
          
          <div className="my-6 rounded-xl bg-muted/50 p-4 inline-block">
            <p className="text-4xl font-black text-primary">
              {cravingBefore} <span className="text-muted-foreground/50 text-2xl font-normal">→</span> {cravingAfter}
            </p>
            <p className="mt-1 text-sm font-medium text-muted-foreground">
              {helped ? `Craving dropped by ${cravingBefore - cravingAfter} points 🎉` : 'No drop this time'}
            </p>
          </div>

          <p className="text-muted-foreground mb-6">
            {helped
              ? 'Your craving dropped. That activity worked for you.'
              : 'Some cravings are stubborn. Try a different activity next round.'}
          </p>
          
          <Link to="/dashboard">
            <Button>Back to dashboard</Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Craving SOS</h1>
        <p className="mt-1 text-muted-foreground">
          Tell me what's triggering you, and I'll give you a 2‑minute distraction.
        </p>
      </div>

      {!activity && (
        <Card>
          <label className="text-sm font-medium text-foreground">Current trigger</label>
          <div className="mt-3">
            <TriggerSelector
              selected={trigger ? [trigger] : []}
              onChange={(t) => setTrigger(t[0] ?? '')}
              single
            />
          </div>
          <label className="mt-6 block text-sm font-medium text-foreground">
            How strong is the craving? ({cravingBefore}/10)
          </label>
          <input
            type="range"
            min={1}
            max={10}
            value={cravingBefore}
            onChange={(e) => setCravingBefore(Number(e.target.value))}
            className="mt-2 w-full accent-emerald-600"
          />
          <Button
            className="mt-6 w-full"
            size="lg"
            disabled={!trigger || loading}
            onClick={getActivity}
          >
            <Sparkles className="h-4 w-4" />
            {loading ? 'Finding…' : 'Give me a 2‑minute activity'}
          </Button>
        </Card>
      )}

      {activity && (
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">
              {activity.type.replace('_', ' ')}
            </span>
            <span className="text-xs text-muted-foreground">
              ~{Math.round(activity.duration / 60)} min
            </span>
          </div>

          <h2 className="text-2xl font-bold text-foreground">{activity.title}</h2>

          {activity.type === 'meme' ? (
            <div className="space-y-3">
              {memeLoading && (
                <div className="flex h-64 items-center justify-center rounded-xl bg-muted">
                  <p className="text-sm text-muted-foreground">Loading a meme…</p>
                </div>
              )}
              {!memeLoading && meme && (
                <>
                  <img
                    src={meme.url}
                    alt={meme.title}
                    className="max-h-80 w-full rounded-xl object-contain"
                    loading="lazy"
                  />
                  <p className="text-sm text-muted-foreground">{meme.title}</p>
                </>
              )}
              {!memeLoading && !meme && (
                <p className="text-sm text-muted-foreground">
                  Couldn’t load a meme — but here’s the idea: open{' '}
                  <a
                    className="text-primary underline"
                    href="https://meme-api.com/gimme"
                    target="_blank"
                    rel="noreferrer"
                  >
                    a random meme
                  </a>{' '}
                  and laugh for a minute.
                </p>
              )}
              <Button variant="outline" size="sm" onClick={fetchMeme} disabled={memeLoading}>
                <RefreshCw className="h-4 w-4" /> Another
              </Button>
            </div>
          ) : (
            <p className="text-foreground leading-relaxed whitespace-pre-line">
              {activity.content}
            </p>
          )}

          <div className="border-t border-border pt-4">
            <label className="text-sm font-medium text-foreground">
              Rate your craving now:{' '}
              <span className="text-primary">{cravingAfter}/10</span>
            </label>
            <input
              type="range"
              min={1}
              max={10}
              value={cravingAfter}
              onChange={(e) => setCravingAfter(Number(e.target.value))}
              className="mt-2 w-full accent-emerald-600"
            />
            <Button className="mt-4 w-full" size="lg" onClick={complete}>
              I’m done
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}