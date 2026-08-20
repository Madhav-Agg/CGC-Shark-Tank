import type { Judge } from '../constants/event'

type Props = {
  judge: Judge
}

export function JudgeCard({ judge }: Props) {
  const glow = judge.panel === 'founder'

  return (
    <article
      className={`judge-card rounded-3xl border border-white/8 bg-card p-7 text-center ${
        glow ? 'shadow-[0_0_40px_-12px_rgba(255,80,0,0.55)]' : ''
      }`}
    >
      <div
        className={`mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border ${
          glow ? 'border-orange-1/50' : 'border-white/10'
        } bg-surface`}
      >
        {judge.photo ? (
          <img src={judge.photo} alt={judge.name} className="h-full w-full object-cover" />
        ) : (
          <svg viewBox="0 0 80 80" className="h-16 w-16 text-white/18" aria-hidden>
            <circle cx="40" cy="28" r="14" fill="currentColor" />
            <path d="M12 70c4-16 16-24 28-24s24 8 28 24" fill="currentColor" />
          </svg>
        )}
      </div>
      <h3 className="mt-5 font-heading text-lg font-semibold text-white">{judge.name}</h3>
      <p className="mt-1 text-xs uppercase tracking-[0.18em] text-orange-1">{judge.role}</p>
      <p className="mt-2 text-sm text-white/45">{judge.affiliation}</p>
    </article>
  )
}
