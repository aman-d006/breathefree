import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border bg-card/60 p-6 shadow-sm backdrop-blur-md transition-all',
        'hover:shadow-md hover:border-primary/20',
        className,
      )}
      {...props}
    />
  )
}