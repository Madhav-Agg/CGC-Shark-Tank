import { useEffect, useRef } from 'react'
import { GOOGLE_FORM } from '../constants/event'
import { gsap } from '../lib/gsap'
import { MagneticButton } from './MagneticButton'

export function CTA() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-inner', {
        scale: 0.96,
        opacity: 0,
        duration: 1,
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
    <section ref={root} className="relative py-24">
      <div className="cta-inner relative mx-auto max-w-4xl overflow-hidden rounded-[2.2rem] border border-white/8 px-6 py-20 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,123,0,0.18),transparent_60%)]" />
        <h2 className="relative font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Your idea deserves the spotlight.
        </h2>
        <p className="relative mx-auto mt-5 max-w-lg text-base text-white/55">
          Register now and take your first step toward building the next big startup.
        </p>
        <div className="relative mt-10">
          <MagneticButton href={GOOGLE_FORM} className="px-10 py-4 text-base">
            Register Now
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
