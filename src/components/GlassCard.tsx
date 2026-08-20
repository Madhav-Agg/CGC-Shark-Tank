import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
}

export function GlassCard({ children, className = '' }: Props) {
  return <div className={`glass rounded-3xl ${className}`}>{children}</div>
}
