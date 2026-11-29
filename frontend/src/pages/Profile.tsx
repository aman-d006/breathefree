import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'
import api, { INTERESTS, type User } from '@/lib/api'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/utils'

export default function Profile() {
  const navigate = useNavigate()
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('bf_user')
    return stored ? JSON.parse(stored) : null
  })
  
  const [form, setForm] = useState({
    cigs_per_day_before: user?.cigs_per_day_before ?? 10,
    price_per_cig: user?.price_per_cig ?? 20,
    interests: user?.interests ?? [],
  })
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (!user) return null // Protected by App.tsx Route

  const toggleInterest = (i: string) =>
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(i)
        ? f.interests.filter((x) => x !== i)
        : [...f.interests, i],
    }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await api.patch<User>('/auth/me', form)
      localStorage.setItem('bf_user', JSON.stringify(data))
      setUser(data)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.detail ?? 'Could not save profile')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-muted rounded-full">
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Your Profile</h1>
          <p className="text-sm text-muted-foreground">Manage your personal details and habits.</p>
        </div>
      </div>

      <Card className="p-6">
        <form onSubmit={submit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Name</label>
              <Input value={user.name} disabled className="bg-muted" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Email</label>
              <Input value={user.email} disabled className="bg-muted" />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-muted/20 p-4">
            <h3 className="mb-3 text-sm font-semibold text-foreground">Baseline Habits</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">
                  Cigarettes / day (before quitting)
                </label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={form.cigs_per_day_before}
                  onChange={(e) => setForm({ ...form, cigs_per_day_before: Number(e.target.value) })}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">
                  Price per cig (₹)
                </label>
                <Input
                  type="number"
                  min={0}
                  max={500}
                  step="0.5"
                  value={form.price_per_cig}
                  onChange={(e) => setForm({ ...form, price_per_cig: Number(e.target.value) })}
                />
              </div>
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-foreground">Interests</p>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map((i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => toggleInterest(i)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm font-medium capitalize transition-all',
                    form.interests.includes(i)
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-foreground hover:border-primary/40',
                  )}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="text-sm text-rose-600">{error}</p>}

          <Button type="submit" className="w-full" disabled={loading}>
            <Save className="h-4 w-4 mr-2" /> {loading ? 'Saving…' : 'Save Changes'}
          </Button>
        </form>
      </Card>
    </div>
  )
}