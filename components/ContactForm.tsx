'use client';

import { type ChangeEvent, type FormEvent, useMemo, useState } from 'react';

const services = [
  'Inbound Call Support',
  'Outbound Sales',
  'Technical Support',
  'Live Chat Support',
  'Appointment Scheduling',
  'Other'
];

export function ContactForm() {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', service: services[0], message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isValidEmail = useMemo(
    () => /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/i.test(form.email),
    [form.email]
  );

  const handleChange = (field: keyof typeof form) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!form.name.trim()) nextErrors.name = 'Name is required.';
    if (!form.email.trim()) nextErrors.email = 'Email is required.';
    if (form.email.trim() && !isValidEmail) nextErrors.email = 'Enter a valid email address.';
    if (!form.message.trim()) nextErrors.message = 'Message is required.';

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setForm({ name: '', company: '', email: '', phone: '', service: services[0], message: '' });
    }
  };

  return (
    <div className="card-surface p-8">
      <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Send us a message</h2>
      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Our team responds to inquiries within one business day.</p>

      {submitted && (
        <div className="mt-6 rounded-3xl bg-sky-100 p-4 text-sky-700 dark:bg-slate-800 dark:text-sky-200">
          Thanks for reaching out! We&apos;ll be in touch soon.
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
            <span>Name</span>
            <input value={form.name} onChange={handleChange('name')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            {errors.name && <span className="text-xs text-rose-500">{errors.name}</span>}
          </label>
          <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
            <span>Company</span>
            <input value={form.company} onChange={handleChange('company')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
            <span>Email</span>
            <input type="email" value={form.email} onChange={handleChange('email')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            {errors.email && <span className="text-xs text-rose-500">{errors.email}</span>}
          </label>
          <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
            <span>Phone</span>
            <input value={form.phone} onChange={handleChange('phone')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
          </label>
        </div>

        <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
          <span>Service</span>
          <select value={form.service} onChange={handleChange('service')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
            {services.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
          <span>Message</span>
          <textarea value={form.message} onChange={handleChange('message')} rows={5} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
          {errors.message && <span className="text-xs text-rose-500">{errors.message}</span>}
        </label>

        <button type="submit" className="inline-flex items-center justify-center rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-800">
          Submit Inquiry
        </button>
      </form>
    </div>
  );
}
