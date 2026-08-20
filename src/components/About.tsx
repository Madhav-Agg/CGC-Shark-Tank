import { useEffect, useRef } from 'react'
import { Lightbulb, TrendingUp, Wallet } from 'lucide-react'
import { ABOUT_CARDS } from '../constants/event'
import { gsap } from '../lib/gsap'
import { GlassCard } from './GlassCard'
import { SectionHeading } from './SectionHeading'

const ICONS = [Lightbulb, TrendingUp, Wallet]

export function About() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-card', {
        y: 48,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 75%',
        },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={root} className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About"
          title="Why CGC Shark Tank?"
          subtitle="A stage built for student founders who want more than applause — they want a path."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {ABOUT_CARDS.map((card, i) => {
            const Icon = ICONS[i]
            return (
              <GlassCard key={card.title} className="about-card p-8">
                <div className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-orange-1/20 bg-orange-1/10 text-orange-1">
                  <Icon size={20} strokeWidth={1.7} />
                </div>
                <h3 className="font-heading text-xl font-semibold text-white">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">{card.body}</p>
              </GlassCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
