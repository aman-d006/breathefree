import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function Terms() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-3xl">
        <Link to="/">
          <Button variant="ghost" className="mb-6 pl-0">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Button>
        </Link>
        
        <h1 className="text-3xl font-bold mb-4">Terms of Service</h1>
        <p className="text-sm text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>
        
        <div className="space-y-6 text-foreground">
          <section>
            <h2 className="text-xl font-semibold mb-2">1. Not Medical Advice</h2>
            <p className="text-muted-foreground">
              Let'sUnhook is a behavioral tracking tool, not a medical device. The content and activities provided are for informational and motivational purposes only. If you are experiencing severe withdrawal symptoms, please consult a healthcare professional.
            </p>
          </section>
          
          <section>
            <h2 className="text-xl font-semibold mb-2">2. Your Responsibility</h2>
            <p className="text-muted-foreground">
              You are responsible for maintaining the confidentiality of your account. You agree to use the app only for lawful purposes and in accordance with your local tobacco cessation laws.
            </p>
          </section>
          
          <section>
            <h2 className="text-xl font-semibold mb-2">3. Termination</h2>
            <p className="text-muted-foreground">
              We reserve the right to suspend or terminate accounts that violate these terms or abuse the service.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}