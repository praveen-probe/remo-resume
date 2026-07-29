import Link from 'next/link';

export function CTASection() {
  return (
    <section className="bg-brand-600 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-100/80">Ready to elevate customer support?</p>
        <h2 className="mt-4 text-3xl sm:text-4xl font-semibold">Launch a support experience that reflects your brand.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sky-100/90">Book a free consultation with our operations team today and see how we can scale a tailored support solution for your business.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-brand-700 shadow-lg shadow-slate-950/10 transition hover:bg-slate-100">
            Book Free Consultation
          </Link>
          <Link href="/pricing" className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10">
            View Pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
