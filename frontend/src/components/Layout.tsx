import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, PlusCircle, LifeBuoy, BarChart3, LogOut, Moon, Sun, User as UserIcon
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { useTheme } from '@/hooks/useTheme'
import api, { type DailyLog } from '@/lib/api'
import { useStreak } from '@/hooks/useStreak'

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/track', label: 'Track', icon: PlusCircle },
  { to: '/sos', label: 'SOS', icon: LifeBuoy },
  { to: '/report', label: 'Report', icon: BarChart3 },
]

export default function Layout() {
  const navigate = useNavigate()
  const { theme, toggle } = useTheme()
  const user = JSON.parse(localStorage.getItem('bf_user') || 'null')
  const [logs, setLogs] = useState<DailyLog[]>([])
  const streak = useStreak(logs)

  useEffect(() => {
    api.get<DailyLog[]>('/tracking/').then((r) => setLogs(r.data)).catch(() => {})
  }, [])

  const logout = () => {
    localStorage.removeItem('bf_token')
    localStorage.removeItem('bf_user')
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border glass">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link to="/dashboard" className="flex items-center gap-2">
            <img src="/lu-icon.svg" alt="" className="h-7 w-7 rounded-md" />
            <span className="text-lg font-bold text-primary">Let'sUnhook</span>
            <span
              key={streak.count}
              className={cn(
                'ml-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold',
                'bg-primary/10 text-primary animate-leaf-pop',
              )}
              title={`Best streak: ${streak.best} days`}
            >
              🌱 {streak.count}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  )
                }
              >
                <Icon className="h-4 w-4" /> {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {user && (
              <span className="hidden sm:inline text-sm text-muted-foreground mr-2">
                Hi, {user.name.split(' ')[0]}
              </span>
            )}
            <Link
              to="/profile"
              className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
              title="Profile"
            >
              <UserIcon className="h-4 w-4" />
            </Link>
            <button
              onClick={toggle}
              className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={logout}
              className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
              title="Log out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>

        <nav className="md:hidden flex items-center justify-around border-t border-border bg-card pb-[env(safe-area-inset-bottom)]">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex flex-1 flex-col items-center gap-1 py-2.5 text-xs transition',
                  isActive ? 'text-primary' : 'text-muted-foreground',
                )
              }
            >
              <Icon className="h-5 w-5" /> {label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-6 pb-24 md:pb-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}