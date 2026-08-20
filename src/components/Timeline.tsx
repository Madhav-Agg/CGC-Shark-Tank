import { useEffect, useRef } from 'react'
import { TIMELINE } from '../constants/event'
import { gsap } from '../lib/gsap'
import { SectionHeading } from './SectionHeading'

export function Timeline() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-line',
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-track',
            start: 'top 70%',
            end: 'bottom 40%',
            scrub: true,
          },
        },
      )

      gsap.from('.timeline-step', {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.16,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.timeline-track',
          start: 'top 72%',
        },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section id="timeline" ref={root} className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Format" title="Competition Format" />

        <div className="timeline-track relative mx-auto mt-16 max-w-2xl">
          <div className="absolute top-2 bottom-2 left-[19px] w-px origin-top overflow-hidden bg-white/8">
            <div className="timeline-line h-full w-full origin-top bg-linear-to-b from-orange-1 to-orange-2 shadow-[0_0_18px_#ff7b00]" />
          </div>

          <ol className="space-y-10">
            {TIMELINE.map((item) => (
              <li key={item.step} className="timeline-step relative pl-16">
                <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-orange-1/40 bg-ink font-heading text-xs font-semibold text-orange-1 shadow-[0_0_20px_rgba(255,123,0,0.25)]">
                  {item.step}
                </div>
                <p className="font-heading text-xs uppercase tracking-[0.22em] text-white/40">
                  Step {item.step.replace(/^0/, '')}
                </p>
                <h3 className="mt-1 font-heading text-2xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-white/50">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
