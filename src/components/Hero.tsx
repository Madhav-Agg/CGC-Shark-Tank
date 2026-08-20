import { useEffect, useRef } from 'react'
import { EVENT, GOOGLE_FORM, ROUNDS, RULEBOOK_PATH } from '../constants/event'
import { gsap } from '../lib/gsap'
import { GlassCard } from './GlassCard'
import { MagneticButton } from './MagneticButton'

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const glow = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 36,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.1,
      })

      gsap.to(glow.current, {
        x: 40,
        y: -30,
        duration: 8,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      })

      gsap.to(card.current, {
        y: -14,
        duration: 3.4,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="top"
      ref={root}
      className="relative flex min-h-svh items-center overflow-hidden pt-24"
    >
      <div
        ref={glow}
        className="pointer-events-none absolute -left-24 top-20 h-[28rem] w-[28rem] rounded-full bg-orange-1/25 blur-[140px]"
      />
      <div className="pointer-events-none absolute right-0 top-40 h-[22rem] w-[22rem] rounded-full bg-orange-2/18 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-orange-1/10 blur-[90px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <div>
          <div className="hero-anim inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-3.5 py-1.5 text-xs font-medium text-white/75">
            <span aria-hidden>🚀</span>
            {EVENT.badge}
          </div>

          <h1 className="hero-anim mt-7 font-heading text-[14vw] font-bold leading-[0.9] tracking-[-0.05em] text-white sm:text-7xl lg:text-8xl">
            CGC{' '}
            <span className="text-gradient">SHARK</span>
            <br />
            TANK
          </h1>

          <p className="hero-anim mt-6 font-heading text-2xl font-medium tracking-tight text-white sm:text-3xl">
            {EVENT.tagline}
          </p>

          <p className="hero-anim mt-5 max-w-xl text-base leading-relaxed text-white/55">
            {EVENT.description}
          </p>

          <div className="hero-anim mt-9 flex flex-wrap gap-3">
            <MagneticButton href={GOOGLE_FORM}>Register Now</MagneticButton>
            <MagneticButton href={RULEBOOK_PATH} variant="ghost">
              View Rulebook
            </MagneticButton>
          </div>
        </div>

        <div ref={card} className="hero-anim mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end">
          <GlassCard className="relative overflow-hidden p-7">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-1/20 blur-3xl" />
            <p className="font-heading text-[11px] uppercase tracking-[0.28em] text-orange-1">
              Competition path
            </p>
            <div className="mt-6 space-y-5">
              <Round label={ROUNDS[0].label} title={ROUNDS[0].title} />
              <div className="pl-[11px] text-white/25">↓</div>
              <Round label={ROUNDS[1].label} title={ROUNDS[1].title} />
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}

function Round({ label, title }: { label: string; title: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-orange-1 shadow-[0_0_16px_#ff7b00]" />
      <div>
        <p className="font-heading text-xs tracking-widest text-white/40">{label}</p>
        <p className="mt-1 font-heading text-xl font-semibold text-white">{title}</p>
      </div>
    </div>
  )
}
