import { useEffect, useRef } from 'react'
import { Calendar, Clock, MapPin, Users } from 'lucide-react'
import { EVENT } from '../constants/event'
import { gsap } from '../lib/gsap'
import { GlassCard } from './GlassCard'
import { SectionHeading } from './SectionHeading'

export function EventDetails() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.detail-card', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 75%',
        },
      })

      document.querySelectorAll<HTMLElement>('.count-num').forEach((el) => {
        const end = Number(el.dataset.count ?? '0')
        const obj = { n: 0 }
        gsap.to(obj, {
          n: end,
          duration: 1.4,
          ease: 'power2.out',
          snap: { n: 1 },
          onUpdate: () => {
            el.textContent = String(obj.n)
          },
          scrollTrigger: {
            trigger: root.current,
            start: 'top 70%',
          },
        })
      })
    }, root)

    return () => ctx.revert()
  }, [])

  const cards = [
    { icon: MapPin, label: 'Venue', value: EVENT.venue },
    { icon: Calendar, label: 'Date', value: EVENT.date },
    { icon: Clock, label: 'Time', value: EVENT.time },
    { icon: Users, label: 'Team Size', value: EVENT.teamSize, count: true },
  ]

  return (
    <section id="details" ref={root} className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Logistics" title="Event Details" />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <GlassCard key={card.label} className="detail-card p-6">
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-1/10 text-orange-1">
                <card.icon size={18} strokeWidth={1.7} />
              </div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/40">{card.label}</p>
              {card.count ? (
                <p className="mt-2 font-heading text-xl font-semibold text-white">
                  <span className="count-num" data-count="1">
                    0
                  </span>
                  –
                  <span className="count-num" data-count="4">
                    0
                  </span>{' '}
                  Members
                </p>
              ) : (
                <p className="mt-2 font-heading text-xl font-semibold text-white">
                  {card.value}
                </p>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
