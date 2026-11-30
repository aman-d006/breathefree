import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, RefreshCw, CheckCircle2, X, Eye, Play, Wand2 } from 'lucide-react'
import api, { type Activity, TRIGGERS } from '@/lib/api'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

type Meme = { title: string; url: string; postLink: string }
type Stage = 'setup' | 'activity' | 'rating' | 'result'

const TRIGGER_LABELS: Record<string, string> = {
  stress: '😰 Stress', boredom: '😴 Boredom', social: '👥 Social', 
  after_meal: '🍽️ After meal', coffee: '☕ Coffee', driving: '🚗 Driving', 
  alcohol: '🍷 Alcohol', habit: '🔁 Habit',
  anxiety: '😟 Anxiety', anger: '😠 Anger', fatigue: '🪫 Fatigue', 
  celebration: '🎉 Celebration',
}

export default function SOS() {
  const [stage, setStage] = useState<Stage>('setup')
  const [selectedTriggers, setSelectedTriggers] = useState<string[]>([])
  const [initialCraving, setInitialCraving] = useState(8)
  const [currentCraving, setCurrentCraving] = useState(8)
  
  const [activity, setActivity] = useState<Activity | null>(null)
  const [meme, setMeme] = useState<Meme | null>(null)
  const [memeLoading, setMemeLoading] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)
  
  const [fetchingTriggers, setFetchingTriggers] = useState(false)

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

  const fetchTodayTriggers = async () => {
    setFetchingTriggers(true)
    try {
      const { data } = await api.get<string[]>('/tracking/today-triggers')
      if (data && data.length > 0) {
        setSelectedTriggers(data)
      } else {
        alert("No triggers saved for today yet! Pick some manually or log a check-in first.")
      }
    } catch {
      alert("Could not load today's triggers.")
    } finally {
      setFetchingTriggers(false)
    }
  }

  const toggleTrigger = (t: string) => {
    setSelectedTriggers(prev => 
      prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]
    )
  }

  const getActivity = async (isContinuation = false, isRotation = false) => {
    setLoading(true)
    setShowAnswer(false)
    try {
      const baseline = isContinuation ? currentCraving : initialCraving
      
      // NEW: Pass the current activity type as exclude_type if rotating
      const excludeType = isRotation ? activity?.type : null

      const { data } = await api.post<Activity>('/sos/recommend', {
        triggers: selectedTriggers,
        craving_before: baseline,
        craving_after: baseline,
        exclude_type: excludeType,
      })
      setActivity(data)
      setStage('activity')
      if (isContinuation) setInitialCraving(currentCraving)
    } finally {
      setLoading(false)
    }
  }

  const submitRating = async () => {
    await api.post('/sos/complete', {
      triggers: selectedTriggers,
      craving_before: initialCraving,
      craving_after: currentCraving,
    }).catch(() => {})
    
    setStage('result')
  }

  const getSplitContent = (content: string) => {
    const answerRegex = /\(Answer:\s*(.*?)\)/i
    const match = content.match(answerRegex)
    if (match) {
      return { question: content.replace(answerRegex, '').trim(), answer: match[1] }
    }
    return { question: content, answer: null }
  }

  // --- STAGES ---

  if (stage === 'setup') {
    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500 px-2 sm:px-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Craving SOS</h1>
          <p className="mt-1 text-sm sm:text-base text-muted-foreground">Select your triggers and we'll guide you through the craving.</p>
        </div>
        <Card className="space-y-6 p-4 sm:p-6">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <label className="text-sm font-semibold text-foreground">What's triggering you? (Select all that apply)</label>
              <Button variant="ghost" size="sm" onClick={fetchTodayTriggers} disabled={fetchingTriggers} className="text-primary hover:text-primary/80 self-start sm:self-auto px-2">
                <Wand2 className="h-4 w-4 mr-1 shrink-0" /> <span className="truncate">{fetchingTriggers ? 'Loading...' : 'Import from log'}</span>
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {TRIGGERS.map((t) => (
                <button
                  key={t}
                  onClick={() => toggleTrigger(t)}
                  className={cn(
                    "rounded-full border px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-all",
                    selectedTriggers.includes(t)
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-card text-foreground hover:border-primary/40"
                  )}
                >
                  {TRIGGER_LABELS[t]}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <label className="block text-sm font-semibold text-foreground mb-4">
              How strong is the craving right now? <span className="text-primary font-bold text-lg ml-1">{initialCraving}/10</span>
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
              className="w-full h-3 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>

          <Button className="w-full h-12 text-base sm:text-lg" disabled={selectedTriggers.length === 0 || loading} onClick={() => getActivity(false, false)}>
            <Sparkles className="mr-2 h-5 w-5 shrink-0" />
            {loading ? 'Finding…' : 'Start SOS Session'}
          </Button>
        </Card>
      </div>
    )
  }

  if (stage === 'activity' && activity) {
    const { question, answer } = getSplitContent(activity.content)

    return (
      <div className="max-w-2xl mx-auto space-y-4 sm:space-y-6 animate-in fade-in duration-300 px-2 sm:px-0">
        
        {/* Active Triggers Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs sm:text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
          <span className="font-semibold text-foreground shrink-0">Active Triggers:</span>
          <div className="flex flex-wrap gap-1">
            {selectedTriggers.map(t => (
              <span key={t} className="bg-card px-2 py-0.5 rounded text-[10px] sm:text-xs border border-border">{TRIGGER_LABELS[t] || t}</span>
            ))}
          </div>
        </div>

        {/* Key prop triggers the smooth animation when activity changes */}
        <Card key={activity.title} className="space-y-4 sm:space-y-6 shadow-md border-primary/20 p-4 sm:p-6 animate-in slide-in-from-right-4 duration-300">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-primary/10 px-2 sm:px-3 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wide text-primary">
              {activity.type.replace('_', ' ')}
            </span>
            <span className="text-[10px] sm:text-xs font-medium text-muted-foreground">~{Math.round(activity.duration / 60)} min</span>
          </div>

          <h2 className="text-xl sm:text-3xl font-black text-foreground leading-tight">{activity.title}</h2>

          {activity.type === 'meme' ? (
            <div className="space-y-3">
              {memeLoading && <div className="flex h-48 sm:h-64 items-center justify-center rounded-xl bg-muted"><p className="text-sm text-muted-foreground">Loading a meme…</p></div>}
              {!memeLoading && meme && (
                <>
                  <img src={meme.url} alt={meme.title} className="max-h-64 sm:max-h-80 w-full rounded-xl object-contain" />
                  <p className="text-xs sm:text-sm text-muted-foreground">{meme.title}</p>
                </>
              )}
              <Button variant="outline" size="sm" onClick={fetchMeme} disabled={memeLoading} className="w-full sm:w-auto">
                <RefreshCw className="h-4 w-4 mr-2" /> Another Meme
              </Button>
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-6">
              <p className="text-foreground leading-relaxed whitespace-pre-line text-base sm:text-xl font-medium">
                {question}
              </p>
              
              {answer && (
                <div>
                  {!showAnswer ? (
                    <Button variant="outline" onClick={() => setShowAnswer(true)} className="w-full sm:w-auto">
                      <Eye className="mr-2 h-4 w-4" /> Reveal Answer
                    </Button>
                  ) : (
                    <div className="rounded-lg bg-emerald-500/10 p-3 sm:p-4 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-medium text-sm sm:text-base animate-in zoom-in-95">
                      Answer: {answer}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-4 sm:pt-6 border-t border-border">
            <Button variant="outline" className="flex-1 h-11 sm:h-12 text-sm sm:text-base" onClick={() => getActivity(false, true)} disabled={loading}>
              <RefreshCw className={cn("h-4 w-4 mr-2", loading && "animate-spin")} /> {loading ? 'Loading...' : 'Different Activity'}
            </Button>
            <Button className="flex-1 h-11 sm:h-12 text-sm sm:text-base" onClick={() => setStage('rating')}>
              <Play className="h-4 w-4 mr-2" /> Activity Finished
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  if (stage === 'rating') {
    return (
      <div className="max-w-2xl mx-auto space-y-6 text-center animate-in fade-in duration-300 px-2 sm:px-0">
        <Card className="p-6 sm:p-10 space-y-6 sm:space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Activity complete!</h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-2">How strong is your craving now?</p>
          </div>
          
          <div className="py-2 sm:py-4">
            <p className={cn(
              "text-6xl sm:text-7xl font-black transition-colors",
              currentCraving >= 7 ? 'text-rose-500' : currentCraving >= 4 ? 'text-amber-500' : 'text-emerald-500'
            )}>
              {currentCraving}
            </p>
          </div>

          <input
            type="range"
            min={1}
            max={10}
            value={currentCraving}
            onChange={(e) => setCurrentCraving(Number(e.target.value))}
            className="w-full accent-primary h-3 bg-muted rounded-lg appearance-none cursor-pointer"
          />

          <Button size="lg" className="w-full h-12 sm:h-14 text-base sm:text-lg" onClick={submitRating}>
            {currentCraving >= 5 ? "Craving is still high" : "Save Final Rating"}
          </Button>
        </Card>
      </div>
    )
  }

  if (stage === 'result') {
    const helped = currentCraving < initialCraving
    const isHighCraving = currentCraving >= 5

    return (
      <div className="max-w-2xl mx-auto space-y-6 text-center animate-in zoom-in-95 duration-300 px-2 sm:px-0">
        <Card className="p-6 sm:p-10">
          <CheckCircle2 className="mx-auto h-16 w-16 sm:h-20 sm:w-20 text-primary" />
          <h1 className="mt-4 sm:mt-6 text-2xl sm:text-3xl font-bold text-foreground">
            {helped ? 'Progress made! 🌱' : 'That’s okay — keep trying'}
          </h1>
          
          <div className="my-6 sm:my-8 rounded-2xl bg-muted/50 p-4 sm:p-6 inline-block w-full max-w-sm mx-auto border border-border">
            <p className="text-4xl sm:text-5xl font-black text-primary">
              {initialCraving} <span className="text-muted-foreground/30 text-2xl sm:text-3xl font-normal mx-1 sm:mx-2">→</span> {currentCraving}
            </p>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm font-medium text-muted-foreground">
              {helped ? `Craving dropped by ${initialCraving - currentCraving} points 🎉` : 'No drop this time'}
            </p>
          </div>

          {isHighCraving && (
            <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8 bg-rose-500/10 text-rose-600 dark:text-rose-400 p-3 sm:p-4 rounded-lg">
              Your craving is still quite high. Don't give up — let's try one more quick activity to fully distract your mind.
            </p>
          )}
          
          <div className="flex flex-col gap-3 mt-4 sm:mt-6">
            {isHighCraving && (
              <Button size="lg" className="h-12 sm:h-14 text-base sm:text-lg" onClick={() => getActivity(true, false)}>
                <RefreshCw className="mr-2 h-5 w-5" /> I'm not done yet (Continue)
              </Button>
            )}
            <Link to="/dashboard" className="w-full">
              <Button variant={isHighCraving ? 'outline' : 'primary'} size="lg" className="w-full h-12 sm:h-14 text-base sm:text-lg">
                <X className="mr-2 h-5 w-5" /> End Session
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    )
  }

  return null
}