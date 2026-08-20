import type { ReactNode } from 'react'

type Props = {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  children?: ReactNode
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: Props) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow ? (
        <p className="mb-4 font-heading text-[11px] font-semibold uppercase tracking-[0.28em] text-orange-1">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-white/55 sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}
