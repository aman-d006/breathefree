import { useEffect, useState } from 'react'
import { Bell, BellOff, Send } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { enablePush, disablePush, isPushEnabled } from '@/lib/push'
import api from '@/lib/api'

export default function PushToggle() {
  const [enabled, setEnabled] = useState(isPushEnabled())
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    setEnabled(isPushEnabled())
  }, [])

  const toggle = async () => {
    setBusy(true)
    try {
      if (enabled) {
        await disablePush()
        setEnabled(false)
      } else {
        await enablePush()
        setEnabled(true)
      }
    } catch (e) {
      alert((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const test = async () => {
    setBusy(true)
    try {
      const { data } = await api.post('/push/test')
      if (data.sent > 0) alert('Test notification sent — check your notifications!')
      else alert('Push failed — subscription may be stale. Disable and re-enable reminders.')
    } catch (e: any) {
      alert(e.response?.data?.detail ?? 'Test failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" onClick={toggle} disabled={busy}>
        {enabled ? <BellOff className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
        {enabled ? 'Disable reminders' : 'Enable reminders'}
      </Button>
      {enabled && (
        <Button variant="ghost" size="sm" onClick={test} disabled={busy}>
          <Send className="h-4 w-4" /> Send test
        </Button>
      )}
    </div>
  )
}