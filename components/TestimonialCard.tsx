import type { Testimonial } from '../types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="card-surface p-8">
      <p className="text-lg text-slate-700 dark:text-slate-200">“{testimonial.quote}”</p>
      <div className="mt-7 border-t border-slate-200 pt-6 dark:border-slate-700">
        <p className="font-semibold text-slate-950 dark:text-white">{testimonial.author}</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{testimonial.role} • {testimonial.company}</p>
      </div>
    </article>
  );
}
