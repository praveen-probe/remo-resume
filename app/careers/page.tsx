import { SectionHeading } from '../../components/SectionHeading';
import { ContactForm } from '../../components/ContactForm';
import { openPositions, benefits } from '../../lib/data';

export default function CareersPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
      <SectionHeading title="Careers" subtitle="Join a distributed team that builds modern support operations and grows with a friendly culture." />
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-10">
          <section className="card-surface p-8">
            <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">Open Positions</h3>
            <div className="mt-6 space-y-5">
              {openPositions.map((position) => (
                <div key={position.title} className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-700/80 dark:bg-slate-900/80">
                  <h4 className="text-xl font-semibold text-slate-950 dark:text-white">{position.title}</h4>
                  <p className="mt-2 text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{position.location} • {position.type}</p>
                  <p className="mt-4 text-slate-600 dark:text-slate-300">{position.summary}</p>
                  <a href="#apply" className="mt-5 inline-flex items-center text-sm font-semibold text-brand-700 hover:text-brand-900 dark:text-sky-300 dark:hover:text-white">
                    Apply now →
                  </a>
                </div>
              ))}
            </div>
          </section>

          <section className="card-surface p-8">
            <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">Benefits</h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {benefits.map((item) => (
                <div key={item.title} className="rounded-3xl border border-slate-200/80 bg-white p-5 dark:border-slate-700/80 dark:bg-slate-950/80">
                  <h4 className="font-semibold text-slate-950 dark:text-white">{item.title}</h4>
                  <p className="mt-3 text-slate-600 dark:text-slate-300">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card-surface p-8">
            <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">Hiring Process</h3>
            <ol className="mt-6 space-y-4 text-slate-600 dark:text-slate-300">
              <li>1. Submit your application through the contact form below.</li>
              <li>2. Join a short screening call with our recruiting team.</li>
              <li>3. Complete a role-specific skills session.</li>
              <li>4. Receive an offer and begin onboarding with our operations team.</li>
            </ol>
          </section>
        </div>

        <div id="apply">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
