import { useRef, type MouseEvent, type ReactNode, type RefObject } from 'react'

type Props = {
  href?: string
  onClick?: () => void
  children: ReactNode
  className?: string
  variant?: 'primary' | 'ghost'
}

export function MagneticButton({
  href,
  onClick,
  children,
  className = '',
  variant = 'primary',
}: Props) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null)

  const onMove = (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'translate(0, 0)'
  }

  const styles =
    variant === 'primary'
      ? 'glow-btn bg-linear-to-r from-orange-1 to-orange-2 text-white'
      : 'border border-white/12 bg-white/4 text-white hover:border-white/20 hover:bg-white/8'

  const shared = `inline-flex items-center justify-center rounded-full px-7 py-3.5 font-heading text-sm font-semibold tracking-wide transition-[transform,box-shadow,background] duration-200 will-change-transform ${styles} ${className}`

  if (href) {
    const external = href.startsWith('http')
    return (
      <a
        ref={ref as RefObject<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={shared}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      ref={ref as RefObject<HTMLButtonElement>}
      type="button"
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={shared}
    >
      {children}
    </button>
  )
}
