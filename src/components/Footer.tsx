import { Mail, Phone } from 'lucide-react'
import { ASSETS, CONTACT } from '../constants/event'
import { GlassCard } from './GlassCard'

function InstagramIcon() {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Footer() {
  const cards = [
    {
      icon: <Mail size={18} />,
      label: 'Email',
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
    },
    {
      icon: <Phone size={18} />,
      label: 'Phone',
      value: CONTACT.phone,
      href: `tel:${CONTACT.phone}`,
    },
    {
      icon: <InstagramIcon />,
      label: 'Instagram',
      value: CONTACT.instagram,
      href: CONTACT.instagramUrl,
    },
  ]

  return (
    <footer id="contact" className="relative pb-10 pt-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex justify-center">
          <img
            src={ASSETS.logo}
            alt="Fusion Club"
            className="h-14 w-auto object-contain mix-blend-screen"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {cards.map((card) => (
            <a key={card.label} href={card.href} className="block">
              <GlassCard className="flex items-center gap-4 p-5 transition-colors hover:border-orange-1/30">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-1/10 text-orange-1">
                  {card.icon}
                </span>
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-white/40">
                    {card.label}
                  </span>
                  <span className="mt-0.5 block font-heading text-sm font-medium text-white">
                    {card.value}
                  </span>
                </span>
              </GlassCard>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
