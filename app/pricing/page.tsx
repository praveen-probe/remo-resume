import { SectionHeading } from '../../components/SectionHeading';
import { PricingCard } from '../../components/PricingCard';
import { plans } from '../../lib/data';

export default function PricingPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
      <SectionHeading title="Pricing" subtitle="Flexible packages for teams of every size, from first hires to enterprise support operations." />
      <div className="mt-12 grid gap-6 xl:grid-cols-3">
        {plans.map((plan) => (
          <PricingCard key={plan.name} plan={plan} />
        ))}
      </div>
      <div className="mt-12 rounded-[2rem] border border-slate-200/80 bg-slate-50 p-10 text-center dark:border-slate-700/80 dark:bg-slate-900/80">
        <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">Need a custom enterprise solution?</h3>
        <p className="mt-4 text-slate-600 dark:text-slate-300">We design tailored support programs for large volume teams, technical operations, and 24/7 multilingual coverage.</p>
        <a href="/contact" className="mt-8 inline-flex items-center justify-center rounded-full bg-brand-700 px-8 py-3 text-sm font-semibold text-white transition hover:bg-brand-800">
          Talk to Sales
        </a>
      </div>
    </div>
  );
}
