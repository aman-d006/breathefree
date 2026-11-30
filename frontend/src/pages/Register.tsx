import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import api, { INTERESTS } from '@/lib/api'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/utils'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    age: 25,
    interests: [] as string[],
    cigs_per_day_before: 10,
    price_per_cig: 20,
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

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
    if (form.interests.length === 0) {
      setError('Please pick at least one interest so we can personalize your SOS activities.')
      return
    }
    setLoading(true)
    try {
      const { data } = await api.post('/auth/register', form)
      localStorage.setItem('bf_token', data.access_token)
      localStorage.setItem('bf_user', JSON.stringify(data.user))
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.detail ?? 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 py-8">
      {/* Back Button */}
      <div className="w-full max-w-lg mb-4 flex justify-start">
        <Link to="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
        </Link>
      </div>

      <Card className="w-full max-w-lg p-6 sm:p-8">
        {/* Header */}
        <div className="mb-8 flex items-start gap-4">
          <img src="/lu-icon.svg" alt="" className="h-12 w-12 rounded-xl" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">Join Let'sUnhook</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Take the first step toward a healthier you.
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <div>
              <label htmlFor="reg-name" className="mb-1.5 block text-sm font-medium text-foreground">
                Full Name
              </label>
              <Input
                id="reg-name"
                placeholder="e.g. Alex Smith"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                autoComplete="name"
              />
            </div>

            <div>
              <label htmlFor="reg-email" className="mb-1.5 block text-sm font-medium text-foreground">
                Email Address
              </label>
              <Input
                id="reg-email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                autoComplete="email"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-password" className="mb-1.5 block text-sm font-medium text-foreground">
                  Password
                </label>
                <Input
                  id="reg-password"
                  type="password"
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  minLength={6}
                  autoComplete="new-password"
                />
              </div>
              <div>
                <label htmlFor="reg-age" className="mb-1.5 block text-sm font-medium text-foreground">
                  Age
                </label>
                <Input
                  id="reg-age"
                  type="number"
                  min={10}
                  max={100}
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
                  required
                />
              </div>
            </div>
          </div>

          {/* Quitting Stats */}
          <div className="rounded-xl border border-border bg-muted/30 p-4">
            <h3 className="mb-3 text-sm font-semibold text-foreground">Your Past Habits</h3>
            <p className="mb-4 text-xs text-muted-foreground">We use this to calculate your real savings.</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-baseline" className="mb-1.5 block text-sm font-medium text-foreground">
                  Cigarettes / day
                </label>
                <Input
                  id="reg-baseline"
                  type="number"
                  min={0}
                  max={100}
                  value={form.cigs_per_day_before}
                  onChange={(e) =>
                    setForm({ ...form, cigs_per_day_before: Number(e.target.value) })
                  }
                />
              </div>
              <div>
                <label htmlFor="reg-price" className="mb-1.5 block text-sm font-medium text-foreground">
                  Price per cig (₹)
                </label>
                <Input
                  id="reg-price"
                  type="number"
                  min={0}
                  max={500}
                  step="0.5"
                  value={form.price_per_cig}
                  onChange={(e) =>
                    setForm({ ...form, price_per_cig: Number(e.target.value) })
                  }
                />
              </div>
            </div>
          </div>

          {/* Interests */}
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              What do you enjoy? <span className="text-muted-foreground font-normal">(Pick at least 1)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map((i) => {
                const isSelected = form.interests.includes(i)
                return (
                  <button
                    type="button"
                    key={i}
                    onClick={() => toggleInterest(i)}
                    className={cn(
                      'rounded-full border px-4 py-2 text-sm font-medium capitalize transition-all',
                      isSelected
                        ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                        : 'border-border bg-card text-foreground hover:border-primary/40',
                    )}
                  >
                    {i}
                  </button>
                )
              })}
            </div>
          </div>

          {error && (
            <div className="rounded-lg bg-rose-500/10 p-3 text-sm text-rose-600 dark:text-rose-400">
              {error}
            </div>
          )}

          <Button type="submit" className="w-full h-12 text-lg" disabled={loading}>
            {loading ? 'Creating account…' : (
              <>
                Create account <ArrowRight className="ml-2 h-5 w-5" />
              </>
            )}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  )
}