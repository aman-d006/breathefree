import { Link } from 'react-router-dom'
import { ArrowLeft, Mail, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

export default function Support() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-2xl">
        <Link to="/">
          <Button variant="ghost" className="mb-6 pl-0">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Button>
        </Link>
        
        <h1 className="text-3xl font-bold mb-6">Help & Support</h1>
        
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="p-6">
            <Mail className="h-8 w-8 text-primary mb-3" />
            <h2 className="text-lg font-semibold">Email Us</h2>
            <p className="text-sm text-muted-foreground mt-1 mb-4">We usually reply within 24 hours.</p>
            <a href="mailto:support@letsunhook.app" className="text-primary font-medium hover:underline">
              support@letsunhook.app
            </a>
          </Card>

          <Card className="p-6">
            <MessageCircle className="h-8 w-8 text-primary mb-3" />
            <h2 className="text-lg font-semibold">Community</h2>
            <p className="text-sm text-muted-foreground mt-1 mb-4">Join the discussion and find support.</p>
            <a href="#" className="text-primary font-medium hover:underline opacity-50 cursor-not-allowed" title="Coming soon">
              Forum (Coming Soon)
            </a>
          </Card>
        </div>
      </div>
    </div>
  )
}