import type { TimelineStep } from '../types';

interface TimelineProps {
  items: TimelineStep[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="space-y-8">
      {items.map((item) => (
        <div key={item.year} className="flex gap-6 rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-soft dark:border-slate-700/80 dark:bg-slate-950/80">
          <div className="min-w-[5rem] text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">{item.year}</div>
          <div>
            <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{item.title}</h3>
            <p className="mt-3 text-slate-600 dark:text-slate-300">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
