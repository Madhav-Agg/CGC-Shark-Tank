import { Check } from 'lucide-react'
import { ELIGIBILITY, RULEBOOK_PATH, RULES_PREVIEW } from '../constants/event'
import { GlassCard } from './GlassCard'
import { MagneticButton } from './MagneticButton'
import { SectionHeading } from './SectionHeading'

export function Rules() {
  return (
    <section id="rules" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Guidelines"
          title="Eligibility + Rules"
          subtitle="A concise preview. The full rulebook has the complete protocol."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          <GlassCard className="p-8 sm:p-10">
            <h3 className="font-heading text-2xl font-semibold text-white">Eligibility</h3>
            <ul className="mt-7 space-y-4">
              {ELIGIBILITY.map((item) => (
                <RuleItem key={item} text={item} />
              ))}
            </ul>
          </GlassCard>

          <GlassCard className="p-8 sm:p-10">
            <h3 className="font-heading text-2xl font-semibold text-white">
              Important Rules
            </h3>
            <ul className="mt-7 space-y-4">
              {RULES_PREVIEW.map((item) => (
                <RuleItem key={item} text={item} />
              ))}
            </ul>
          </GlassCard>
        </div>

        <div className="mt-10 flex justify-center">
          <MagneticButton href={RULEBOOK_PATH} variant="ghost">
            Download Complete Rulebook
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}

function RuleItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3 text-sm leading-relaxed text-white/60">
      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-1/15 text-orange-1">
        <Check size={12} strokeWidth={2.5} />
      </span>
      {text}
    </li>
  )
}
