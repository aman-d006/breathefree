import { TRIGGERS } from '@/lib/api'
import { cn } from '@/lib/utils'

interface Props {
  selected: string[]
  onChange: (next: string[]) => void
  single?: boolean
}

const labels: Record<string, string> = {
  stress: '😰 Stress',
  boredom: '😴 Boredom',
  social: '👥 Social',
  after_meal: '🍽️ After meal',
  coffee: '☕ Coffee',
  driving: '🚗 Driving',
  alcohol: '🍷 Alcohol',
  habit: '🔁 Habit',
}

export default function TriggerSelector({ selected, onChange, single }: Props) {
  const toggle = (t: string) => {
    if (single) {
      onChange([t])
      return
    }
    onChange(selected.includes(t) ? selected.filter((x) => x !== t) : [...selected, t])
  }

  return (
    <div className="flex flex-wrap gap-2">
      {TRIGGERS.map((t) => {
        const active = selected.includes(t)
        return (
          <button
            key={t}
            type="button"
            onClick={() => toggle(t)}
            className={cn(
              'rounded-full border px-3 py-1.5 text-sm font-medium transition',
              active
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-gray-200 bg-white text-gray-600 hover:border-emerald-300',
            )}
          >
            {labels[t] ?? t}
          </button>
        )
      })}
    </div>
  )
}