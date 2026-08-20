import { useEffect, useRef } from 'react'
import { JUDGES } from '../constants/event'
import { gsap } from '../lib/gsap'
import { JudgeCard } from './JudgeCard'
import { SectionHeading } from './SectionHeading'

export function Judges() {
  const root = useRef<HTMLElement>(null)
  const alumni = JUDGES.filter((j) => j.panel === 'alumni')
  const founders = JUDGES.filter((j) => j.panel === 'founder')

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.judge-card', {
        scale: 0.92,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 72%',
        },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section id="jury" ref={root} className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Jury" title="Meet the Jury" />

        <div className="mt-16">
          <h3 className="mb-6 font-heading text-sm uppercase tracking-[0.24em] text-white/40">
            Alumni Panel
          </h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {alumni.map((judge) => (
              <JudgeCard key={judge.id} judge={judge} />
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h3 className="mb-6 font-heading text-sm uppercase tracking-[0.24em] text-white/40">
            Founder & Investor Panel
          </h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {founders.map((judge) => (
              <JudgeCard key={judge.id} judge={judge} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
