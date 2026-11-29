import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-3xl">
        <Link to="/">
          <Button variant="ghost" className="mb-6 pl-0">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Button>
        </Link>
        
        <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>
        
        <div className="space-y-6 text-foreground">
          <section>
            <h2 className="text-xl font-semibold mb-2">1. Your Data is Yours</h2>
            <p className="text-muted-foreground">
              We do not sell, rent, or trade your personal information. The data you log about your cravings and habits is strictly used to generate your personal reports and improve the app's suggestions for you.
            </p>
          </section>
          
          <section>
            <h2 className="text-xl font-semibold mb-2">2. What We Collect</h2>
            <p className="text-muted-foreground">
              We collect your email, name, age, and interests to personalize your experience. We also store your daily logs (episodes, triggers, cravings). We do not collect any biometric or medical data.
            </p>
          </section>
          
          <section>
            <h2 className="text-xl font-semibold mb-2">3. Security</h2>
            <p className="text-muted-foreground">
              Your password is securely hashed (bcrypt). All data is transmitted over HTTPS. We use industry-standard cloud infrastructure (Supabase) with strict access controls.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}