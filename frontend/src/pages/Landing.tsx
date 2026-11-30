import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import {
  Leaf,
  LifeBuoy,
  BarChart3,
  Heart,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Shield,
  Clock,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

export default function Landing() {
  const token = localStorage.getItem('bf_token')
  const [year] = useState(new Date().getFullYear())

  // If logged in, offer a shortcut, but don't auto-redirect
  const loggedIn = Boolean(token)

  useEffect(() => {
    document.title = "Let'sUnhook — Break free from tobacco"
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top nav */}
      <header className="sticky top-0 z-30 border-b border-border glass">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <img src="/lu-icon.svg" alt="" className="h-7 w-7 rounded-md" />
            <span className="text-lg font-bold text-primary">Let'sUnhook</span>
          </Link>
          <nav className="flex items-center gap-2">
            {loggedIn ? (
              <Link to="/dashboard">
                <Button size="sm">Go to dashboard</Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Sign in
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">Get started</Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-50 via-background to-teal-50 dark:from-emerald-950/40 dark:via-background dark:to-teal-950/40" />
        <div className="mx-auto max-w-6xl px-4 py-20 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" /> A kinder way to quit
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Break free from tobacco,
            <br />
            <span className="text-primary">one craving at a time.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Let'sUnhook is your personal companion to quit smoking — track habits, beat
            cravings with 2‑minute activities, and watch your progress grow like a leaf.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to={loggedIn ? '/dashboard' : '/register'}>
              <Button size="lg" className="w-full sm:w-auto">
                {loggedIn ? 'Back to your dashboard' : 'Start your journey — free'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                I already have an account
              </Button>
            </Link>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            No card. No spam. Just you and your health.
          </p>
        </div>
      </section>

      {/* Product Preview with Label */}
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-4">
        <div className="text-center mb-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            A look inside your new journey
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card/50 p-2 shadow-2xl backdrop-blur-sm">
          <img
            src="/preview.png"
            alt="Let'sUnhook Dashboard Preview showing streak, savings, and weekly chart"
            className="w-full rounded-xl shadow-inner object-cover"
            onError={(e) => {
              // If the user hasn't uploaded the screenshot yet, hide the box gracefully
              e.currentTarget.parentElement!.style.display = 'none'
            }}
          />
        </div>
      </section>

      {/* Awareness facts */}
      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              stat: '8M+',
              label: 'deaths every year from tobacco use worldwide (WHO)',
            },
            {
              stat: '70%',
              label: 'of smokers say they want to quit — you are not alone',
            },
            {
              stat: '20 min',
              label: 'after your last cigarette, your heart rate begins to recover',
            },
            {
              stat: '1 year',
              label: 'after quitting, your heart disease risk halves',
            },
          ].map((f) => (
            <Card key={f.stat} className="border-border bg-card">
              <p className="text-3xl font-extrabold text-primary">{f.stat}</p>
              <p className="mt-2 text-sm text-muted-foreground">{f.label}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground">How Let'sUnhook helps</h2>
          <p className="mt-3 text-muted-foreground">
            Three simple tools to help you along the way.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Leaf,
              title: 'Track daily',
              body: 'Log your episodes, triggers, and craving intensity in under 30 seconds. No judgment — just honesty.',
            },
            {
              icon: LifeBuoy,
              title: 'Beat cravings (SOS)',
              body: 'In the middle of a craving? Get a personalised 2‑minute activity — a riddle, a stretch, a breathing exercise — matched to your interests.',
            },
            {
              icon: BarChart3,
              title: 'See your progress',
              body: 'A weekly report shows your triggers, patterns, and savings. Watch your streak grow and your money come back.',
            },
          ].map(({ icon: Icon, title, body }) => (
            <Card key={title} className="border-border bg-card">
              <Icon className="h-8 w-8 text-primary" />
              <h3 className="mt-4 text-xl font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Why it works */}
      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground">
                Built for real cravings, not ideal ones.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Most quit apps ask you to ignore cravings. We help you surf them.
                The 2‑minute SOS activities are designed around peer-reviewed
                behaviour-change techniques — grounding, breathing, distraction,
                and interest-matched micro-tasks.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Personalised to your hobbies and age',
                  'Non-judgmental — every entry counts',
                  'Track ₹ savings so quitting feels tangible',
                  'Private. No ads. No data selling.',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Heart, label: 'Health first', body: 'Every smoke-free day is recovery.' },
                { icon: Shield, label: 'Private', body: 'Your data stays yours. Always.' },
                { icon: Clock, label: '2-minute SOS', body: 'Fits into the smallest break.' },
                { icon: Sparkles, label: 'Personalised', body: 'Activities that fit you.' },
              ].map(({ icon: Icon, label, body }) => (
                <Card key={label} className="border-border bg-card">
                  <Icon className="h-6 w-6 text-primary" />
                  <p className="mt-2 font-semibold text-foreground">{label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{body}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h2 className="text-3xl font-bold text-foreground">Your first smoke-free day starts today.</h2>
        <p className="mt-4 text-muted-foreground">
          Free forever. No card required. Set up in under a minute.
        </p>
        <div className="mt-8">
          <Link to={loggedIn ? '/dashboard' : '/register'}>
            <Button size="lg">
              {loggedIn ? 'Back to your dashboard' : 'Get started free'}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Updated Footer with Working Links */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            
            <div className="flex items-center gap-2">
              <img src="/lu-icon.svg" alt="" className="h-6 w-6 rounded-md" />
              <span className="text-lg font-bold text-foreground">Let'sUnhook</span>
            </div>

            <nav className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <Link to="/about" className="transition hover:text-primary">About Us</Link>
              <Link to="/support" className="transition hover:text-primary">Support</Link>
              <Link to="/privacy" className="transition hover:text-primary">Privacy Policy</Link>
              <Link to="/terms" className="transition hover:text-primary">Terms of Service</Link>
            </nav>

            <p className="text-xs text-muted-foreground">
              © {year} Let'sUnhook. Built for healthier lungs.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}