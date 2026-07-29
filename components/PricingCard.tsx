import type { Plan } from '../types';

interface PricingCardProps {
  plan: Plan;
}

export function PricingCard({ plan }: PricingCardProps) {
  return (
    <article className={`card-surface p-8 ${plan.highlighted ? 'border-2 border-brand-500 shadow-soft' : ''}`}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{plan.name}</p>
          <p className="mt-4 text-4xl font-semibold text-slate-950 dark:text-white">{plan.price}</p>
        </div>
        {plan.highlighted && <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.32em] text-sky-700">Popular</span>}
      </div>
      <p className="mt-6 text-slate-600 dark:text-slate-300">{plan.description}</p>
      <ul className="mt-8 space-y-4 text-sm text-slate-600 dark:text-slate-300">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <span className="mt-1 h-2 w-2 rounded-full bg-brand-600" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button className={`mt-8 w-full rounded-full px-6 py-3 text-sm font-semibold transition ${plan.highlighted ? 'bg-brand-700 text-white hover:bg-brand-800' : 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800'}`}>
        Start {plan.name}
      </button>
    </article>
  );
}
