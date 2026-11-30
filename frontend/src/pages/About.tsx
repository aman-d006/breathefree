import { Link } from 'react-router-dom'
import { ArrowLeft, Heart, Shield, Sparkles, Brain, Clock, Leaf } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-4xl px-4 py-12 animate-in fade-in duration-500">
        
        {/* Back Button */}
        <Link to="/">
          <Button variant="ghost" className="mb-8 pl-0 hover:bg-transparent">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Button>
        </Link>
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex justify-center mb-6">
            <div className="rounded-full bg-primary/10 p-4">
              <Leaf className="h-10 w-10 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl mb-4">
            Why we built Let'sUnhook
          </h1>
          <p className="text-lg text-muted-foreground">
            Quitting tobacco is one of the hardest things a person can do. We believe you shouldn't have to do it alone, and you shouldn't have to rely on willpower alone.
          </p>
        </div>

        {/* The Science Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Brain className="h-6 w-6 text-primary" /> The Science of Cravings
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="p-6">
              <Clock className="h-8 w-8 text-rose-500 mb-4" />
              <h3 className="font-semibold text-lg mb-2">They are temporary</h3>
              <p className="text-sm text-muted-foreground">
                A craving usually peaks and fades within <strong>3 to 5 minutes</strong>. Our SOS activities are designed to perfectly outlast this window, breaking the neurological loop before you give in.
              </p>
            </Card>
            <Card className="p-6">
              <Heart className="h-8 w-8 text-blue-500 mb-4" />
              <h3 className="font-semibold text-lg mb-2">Triggers are learned</h3>
              <p className="text-sm text-muted-foreground">
                Your brain associates specific things (coffee, driving, stress) with nicotine. By tracking these triggers, we help you unlearn the habit and replace it with healthier micro-habits.
              </p>
            </Card>
          </div>
        </section>

        {/* Our Principles */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" /> Our Principles
          </h2>
          <div className="space-y-4">
            {[
              { title: 'Zero Judgment', body: 'Slip-ups happen. They are part of the process. Our app tracks your progress, but it never shames you for a relapse. Every entry helps you understand yourself better.' },
              { title: 'Privacy First', body: 'Your health data is incredibly personal. We don\'t sell your data, we don\'t show ads, and we use enterprise-grade encryption to keep your logs safe.' },
              { title: 'Action over Willpower', body: 'Instead of just telling you to "try harder," we give you immediate, actionable 2-minute distractions the moment a craving hits.' },
            ].map((p) => (
              <div key={p.title} className="flex gap-4 p-4 rounded-xl border border-border bg-card">
                <div className="mt-1">
                  <CheckCircleIcon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="text-center bg-muted/40 rounded-2xl p-10 border border-border">
          <Sparkles className="h-8 w-8 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Ready to break free?</h2>
          <p className="text-muted-foreground mb-6">Join thousands of others taking back control of their health.</p>
          <Link to="/register">
            <Button size="lg" className="rounded-full px-8">
              Start your journey
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

function CheckCircleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}