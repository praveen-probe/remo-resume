import { ContactForm } from '../../components/ContactForm';
import { SectionHeading } from '../../components/SectionHeading';
import { contactInfo, businessHours } from '../../lib/data';

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
      <SectionHeading title="Contact" subtitle="Reach our team for a free consultation, support inquiry, or service quote." />

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_0.7fr]">
        <div>
          <ContactForm />
        </div>
        <aside className="space-y-8">
          <div className="card-surface p-8">
            <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">Contact details</h3>
            <p className="mt-5 text-slate-600 dark:text-slate-300">We are available for partnership conversations, onboarding support, and service questions across all supported channels.</p>
            <div className="mt-8 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <div>
                <h4 className="font-semibold text-slate-950 dark:text-white">Phone</h4>
                <p className="mt-2">{contactInfo.phone}</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-950 dark:text-white">Email</h4>
                <p className="mt-2">{contactInfo.email}</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-950 dark:text-white">Office</h4>
                <p className="mt-2">{contactInfo.address}</p>
              </div>
            </div>
          </div>

          <div className="card-surface p-8">
            <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">Business hours</h3>
            <div className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              {businessHours.map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-3xl bg-slate-50 p-4 dark:bg-slate-900/80">
                  <span>{item.value}</span>
                  <span className="text-slate-500 dark:text-slate-400">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-surface p-8 bg-gradient-to-br from-sky-600 to-brand-700 text-white">
            <h3 className="text-2xl font-semibold">Google Map</h3>
            <p className="mt-4 text-sm text-sky-100">Placeholder map showing our headquarters region. Reach out to schedule a virtual consultation or request a discovery meeting.</p>
            <div className="mt-6 h-48 rounded-3xl bg-white/10 p-4 shadow-inner">Map placeholder</div>
          </div>
        </aside>
      </div>
    </div>
  );
}
