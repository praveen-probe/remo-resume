import { SectionHeading } from '../../components/SectionHeading';
import { Timeline } from '../../components/Timeline';
import { team, timeline } from '../../lib/data';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
      <SectionHeading title="About [Your Company Name]" subtitle="A modern call center partner built for trust, speed, and scalable customer support." />

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div className="space-y-8">
          <section className="card-surface p-8">
            <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">Our mission</h3>
            <p className="mt-4 text-slate-600 dark:text-slate-300">We help businesses deliver consistent, high-touch support by combining human-first service with efficient workflows, so every customer interaction supports growth.</p>
          </section>
          <section className="card-surface p-8">
            <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">Our vision</h3>
            <p className="mt-4 text-slate-600 dark:text-slate-300">To be the most trusted support partner for companies scaling customer experiences in SaaS, healthcare, finance, and beyond.</p>
          </section>
        </div>
        <div className="space-y-8">
          <section className="card-surface p-8">
            <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">Core values</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { title: 'Trust', description: 'Transparent communication and predictable delivery at every stage.' },
                { title: 'Quality', description: 'Every agent is trained to represent our client brand with care.' },
                { title: 'Speed', description: 'Fast answers and rapid onboarding for emerging brands.' },
                { title: 'Growth', description: 'Support operations designed to lower churn and increase conversions.' }
              ].map((item) => (
                <div key={item.title} className="rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/80 dark:bg-slate-900/80">
                  <h4 className="font-semibold text-slate-950 dark:text-white">{item.title}</h4>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card-surface p-8">
            <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">Why clients trust us</h3>
            <ul className="mt-6 space-y-4 text-slate-600 dark:text-slate-300">
              <li>• Proven support systems for fast-growing enterprise and SMB businesses.</li>
              <li>• Flexible service packages that adapt to seasonal and volume changes.</li>
              <li>• Dedicated onboarding, training, and quality assurance for every engagement.</li>
            </ul>
          </section>
        </div>
      </div>

      <section className="mt-16">
        <SectionHeading title="Meet the leadership team" subtitle="Experienced support operators and client success leaders prepared to scale your service." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {team.map((member) => (
            <div key={member.name} className="card-surface p-8">
              <div className="h-14 w-14 rounded-3xl bg-brand-100 text-brand-700 grid place-items-center text-xl font-semibold">{member.name.charAt(0)}</div>
              <h3 className="mt-6 text-xl font-semibold text-slate-950 dark:text-white">{member.name}</h3>
              <p className="mt-2 text-sm uppercase tracking-[0.24em] text-sky-600">{member.role}</p>
              <p className="mt-4 text-slate-600 dark:text-slate-300">{member.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading title="Our journey" subtitle="A steady build from startup operations to modern customer support services." />
        <Timeline items={timeline} />
      </section>
    </div>
  );
}
