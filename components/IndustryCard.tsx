import type { Industry } from '../types';

interface IndustryCardProps {
  industry: Industry;
}

export function IndustryCard({ industry }: IndustryCardProps) {
  return (
    <div className="card-surface p-6 flex flex-col gap-4 border-slate-200/80 dark:border-slate-700/80">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-100 text-sky-700 dark:bg-slate-800 dark:text-sky-300">
        {industry.icon}
      </div>
      <div>
        <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{industry.title}</h3>
        <p className="mt-3 text-slate-600 dark:text-slate-300">{industry.description}</p>
      </div>
    </div>
  );
}
