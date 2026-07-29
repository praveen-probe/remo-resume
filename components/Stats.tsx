import type { Stat } from '../types';

interface StatsProps {
  items: Stat[];
}

export function Stats({ items }: StatsProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4 mt-10">
      {items.map((item) => (
        <div key={item.label} className="card-surface p-8 text-center">
          <p className="text-4xl font-semibold text-slate-950 dark:text-white">{item.value}</p>
          <p className="mt-3 text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
