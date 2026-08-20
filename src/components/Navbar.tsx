import { useEffect, useState } from 'react'
import { ASSETS, GOOGLE_FORM, NAV_LINKS } from '../constants/event'
import { MagneticButton } from './MagneticButton'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-5'
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between border border-white/8 px-4 transition-all duration-500 ${
          scrolled
            ? 'rounded-2xl bg-black/70 py-2 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl'
            : 'rounded-none border-transparent bg-transparent py-1'
        }`}
      >
        <a href="#top" className="flex items-center gap-2">
          <img
            src={ASSETS.logo}
            alt="Fusion Club"
            className={`w-auto max-w-[170px] object-contain mix-blend-screen transition-all duration-500 sm:max-w-[220px] ${
              scrolled ? 'h-8 sm:h-9' : 'h-9 sm:h-11'
            }`}
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-heading text-[13px] font-medium tracking-wide text-white/60 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <MagneticButton href={GOOGLE_FORM} className="!px-5 !py-2.5 text-xs">
            Register Now
          </MagneticButton>
        </nav>

        <button
          type="button"
          className="relative h-10 w-10 rounded-full border border-white/10 md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`absolute left-2.5 right-2.5 h-px bg-white transition ${
              open ? 'top-5 rotate-45' : 'top-3.5'
            }`}
          />
          <span
            className={`absolute left-2.5 right-2.5 h-px bg-white transition ${
              open ? 'top-5 -rotate-45' : 'top-6'
            }`}
          />
        </button>
      </div>

      {open ? (
        <div className="mx-4 mt-2 rounded-2xl border border-white/8 bg-black/85 p-5 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-heading text-sm text-white/80"
              >
                {link.label}
              </a>
            ))}
            <MagneticButton href={GOOGLE_FORM} className="w-full">
              Register Now
            </MagneticButton>
          </div>
        </div>
      ) : null}
    </header>
  )
}
