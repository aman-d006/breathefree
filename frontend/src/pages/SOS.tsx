import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, RefreshCw, CheckCircle2, ArrowRight, X, Eye } from 'lucide-react'
import api, { type Activity } from '@/lib/api'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import TriggerSelector from '@/components/TriggerSelector'

type Meme = { title: string; url: string; postLink: string }
type Stage = 'setup' | 'activity' | 'rating' | 'result'

export default function SOS() {
  const [stage, setStage] = useState<Stage>('setup')
  const [trigger, setTrigger] = useState<string>('')
  const [initialCraving, setInitialCraving] = useState(8)
  const [currentCraving, setCurrentCraving] = useState(8)
  
  const [activity, setActivity] = useState<Activity | null>(null)
  const [meme, setMeme] = useState<Meme | null>(null)
  const [memeLoading, setMemeLoading] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)

  // Fetch meme if the activity type requires it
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
    setShowAnswer(false) // Reset answer reveal
    try {
      const { data } = await api.post<Activity>('/sos/recommend', {
        trigger,
        craving_before: currentCraving,
        craving_after: currentCraving,
      })
      setActivity(data)
      setStage('activity')
    } finally {
      setLoading(false)
    }
  }

  const submitRating = async () => {
    // Record the session in the backend
    await api.post('/sos/complete', {
      trigger,
      craving_before: initialCraving, // Original craving
      craving_after: currentCraving,   // Current rating
    }).catch(() => {}) // Ignore network errors for the session log
    
    setStage('result')
  }

  const continueSession = () => {
    // Loop back to get a new activity, keeping the current (lower) craving score
    setActivity(null)
    setMeme(null)
    setInitialCraving(currentCraving) 
    getActivity()
  }

  // Helper to extract the answer from the riddle content if it exists
  const getSplitContent = (content: string) => {
    const answerRegex = /\(Answer:\s*(.*?)\)/i
    const match = content.match(answerRegex)
    if (match) {
      return {
        question: content.replace(answerRegex, '').trim(),
        answer: match[1]
      }
    }
    return { question: content, answer: null }
  }

  // --- STAGES ---

  if (stage === 'setup') {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Craving SOS</h1>
          <p className="mt-1 text-muted-foreground">Tell me what's triggering you, and I'll guide you through it.</p>
        </div>
        <Card>
          <label className="text-sm font-medium text-foreground">Current trigger</label>
          <div className="mt-3">
            <TriggerSelector selected={trigger ? [trigger] : []} onChange={(t) => setTrigger(t[0] ?? '')} single />
          </div>
          <label className="mt-6 block text-sm font-medium text-foreground">
            How strong is the craving? ({initialCraving}/10)
          </label>
          <input
            type="range"
            min={1}
            max={10}
            value={initialCraving}
            onChange={(e) => {
              setInitialCraving(Number(e.target.value))
              setCurrentCraving(Number(e.target.value))
            }}
            className="mt-2 w-full accent-primary"
          />
          <Button className="mt-6 w-full" size="lg" disabled={!trigger || loading} onClick={getActivity}>
            <Sparkles className="h-4 w-4" />
            {loading ? 'Finding…' : 'Start SOS Session'}
          </Button>
        </Card>
      </div>
    )
  }

  if (stage === 'activity' && activity) {
    const { question, answer } = getSplitContent(activity.content)

    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">
              {activity.type.replace('_', ' ')}
            </span>
            <span className="text-xs text-muted-foreground">~{Math.round(activity.duration / 60)} min</span>
          </div>

          <h2 className="text-2xl font-bold text-foreground">{activity.title}</h2>

          {activity.type === 'meme' ? (
            <div className="space-y-3">
              {memeLoading && <div className="flex h-64 items-center justify-center rounded-xl bg-muted"><p className="text-sm text-muted-foreground">Loading a meme…</p></div>}
              {!memeLoading && meme && (
                <>
                  <img src={meme.url} alt={meme.title} className="max-h-80 w-full rounded-xl object-contain" />
                  <p className="text-sm text-muted-foreground">{meme.title}</p>
                </>
              )}
              <Button variant="outline" size="sm" onClick={fetchMeme} disabled={memeLoading}>
                <RefreshCw className="h-4 w-4" /> Another Meme
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-foreground leading-relaxed whitespace-pre-line text-lg">
                {question}
              </p>
              
              {/* Riddle Answer Reveal Logic */}
              {answer && (
                <div>
                  {!showAnswer ? (
                    <Button variant="outline" onClick={() => setShowAnswer(true)}>
                      <Eye className="mr-2 h-4 w-4" /> Reveal Answer
                    </Button>
                  ) : (
                    <div className="rounded-lg bg-emerald-500/10 p-4 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-medium">
                      Answer: {answer}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border mt-6">
            <Button variant="outline" className="flex-1" onClick={getActivity} disabled={loading}>
              <RefreshCw className="h-4 w-4 mr-2" /> {loading ? 'Loading...' : 'Another Activity'}
            </Button>
            <Button className="flex-1" onClick={() => setStage('rating')}>
              I'm Done
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  if (stage === 'rating') {
    return (
      <div className="max-w-2xl mx-auto space-y-6 text-center">
        <Card className="p-10 space-y-6">
          <h2 className="text-2xl font-bold text-foreground">How do you feel now?</h2>
          <p className="text-muted-foreground">Let's update your craving score.</p>
          
          <div className="py-6">
            <p className="text-6xl font-black text-primary">{currentCraving}</p>
            <p className="text-sm text-muted-foreground mt-2">out of 10</p>
          </div>

          <input
            type="range"
            min={1}
            max={10}
            value={currentCraving}
            onChange={(e) => setCurrentCraving(Number(e.target.value))}
            className="w-full accent-primary"
          />

          <Button size="lg" className="w-full mt-4" onClick={submitRating}>
            Save Rating
          </Button>
        </Card>
      </div>
    )
  }

  if (stage === 'result') {
    const helped = currentCraving < initialCraving
    const isHighCraving = currentCraving >= 5

    return (
      <div className="max-w-2xl mx-auto space-y-6 text-center">
        <Card className="p-10">
          <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
          <h1 className="mt-4 text-3xl font-bold text-foreground">
            {helped ? 'You beat the craving 🌱' : 'That’s okay — keep trying'}
          </h1>
          
          <div className="my-8 rounded-xl bg-muted/50 p-6 inline-block w-full max-w-xs mx-auto">
            <p className="text-4xl font-black text-primary">
              {initialCraving} <span className="text-muted-foreground/50 text-2xl font-normal">→</span> {currentCraving}
            </p>
            <p className="mt-2 text-sm font-medium text-muted-foreground">
              {helped ? `Craving dropped by ${initialCraving - currentCraving} points 🎉` : 'No drop this time'}
            </p>
          </div>

          <p className="text-muted-foreground mb-8">
            {isHighCraving
              ? "Your craving is still quite high. Don't give up — let's try one more activity to distract your mind."
              : helped
                ? "Great job. The activity worked and the craving is under control."
                : "Some cravings are stubborn. Try a different approach next time."}
          </p>
          
          <div className="flex flex-col gap-3">
            {isHighCraving && (
              <Button size="lg" onClick={continueSession}>
                <RefreshCw className="mr-2 h-4 w-4" /> Continue Session
              </Button>
            )}
            <Link to="/dashboard">
              <Button variant={isHighCraving ? 'outline' : 'default'} size="lg" className="w-full">
                <X className="mr-2 h-4 w-4" /> End Session
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    )
  }

  return null
}