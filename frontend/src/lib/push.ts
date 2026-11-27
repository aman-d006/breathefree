const VAPID_PUBLIC_KEY = import.meta.env.VITE_VAPID_PUBLIC_KEY as string | undefined

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const raw = atob(base64)
  const arr = new Uint8Array(raw.length)
  for (let i = 0; i < raw.length; i++) arr[i] = raw.charCodeAt(i)
  return arr
}

export async function isPushSupported() {
  return 'serviceWorker' in navigator && 'PushManager' in window
}

export async function enablePush(): Promise<PushSubscription | null> {
  if (!(await isPushSupported())) throw new Error('Push not supported in this browser')

  const perm = await Notification.requestPermission()
  if (perm !== 'granted') throw new Error('Notification permission denied')

  await navigator.serviceWorker.register('/sw.js')
  await navigator.serviceWorker.ready
  const reg = await navigator.serviceWorker.getRegistration('/sw.js')
  if (!reg) throw new Error('Service worker registration failed')

  if (!VAPID_PUBLIC_KEY) {
    console.warn('VITE_VAPID_PUBLIC_KEY not set — push will not work end-to-end')
    return null
  }

  const sub =
    (await reg.pushManager.getSubscription()) ??
    (await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
    }))

  localStorage.setItem('bf_push', JSON.stringify(sub.toJSON()))

  // Persist subscription on the backend
  const api = (await import('@/lib/api')).default
  await api.post('/push/subscribe', sub.toJSON()).catch((e) => {
    console.error('Could not save subscription:', e)
  })

  return sub
}

export async function disablePush() {
  const reg = await navigator.serviceWorker.getRegistration('/sw.js')
  const sub = await reg?.pushManager.getSubscription()
  if (sub) {
    const api = (await import('@/lib/api')).default
    await api.delete('/push/unsubscribe', { data: sub.toJSON() }).catch(() => {})
    await sub.unsubscribe()
  }
  localStorage.removeItem('bf_push')
}

export function isPushEnabled() {
  return localStorage.getItem('bf_push') !== null
}