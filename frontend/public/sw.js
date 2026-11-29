self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {}
  const title = data.title || "Let'sUnhook 🌱"
  const body = data.body || 'How are you feeling? Log your craving.'
  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: '/lu-icon.svg',
      badge: '/lu-icon.svg',
      data: { url: data.url || '/dashboard' },
    }),
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = event.notification.data?.url || '/dashboard'
  event.waitUntil(clients.openWindow(url))
})