import type { Service } from '../types';
import { iconMapForServices } from '../lib/data';

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMapForServices[service.icon];
  return (
    <article className="card-surface p-6 transition hover:-translate-y-1 hover:shadow-soft">
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-sky-100 text-sky-700 mb-5">{Icon}</div>
      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{service.title}</h3>
      <p className="mt-3 text-slate-600 dark:text-slate-300">{service.description}</p>
      <ul className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
        {service.benefits.map((benefit) => (
          <li key={benefit}>• {benefit}</li>
        ))}
      </ul>
      <a href="/services" className="mt-6 inline-flex items-center text-sm font-semibold text-brand-700 transition hover:text-brand-900 dark:text-sky-300 dark:hover:text-white">
        {service.cta} →
      </a>
    </article>
  );
}
