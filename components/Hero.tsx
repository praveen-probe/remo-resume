'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, LifeBuoy, MessageCircle } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-soft pb-20 pt-10 sm:pb-24">
      <div className="absolute inset-x-0 top-0 h-72 bg-brand-100/40 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div>
            <span className="inline-flex items-center rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
              Modern call center solutions built for growth
            </span>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mt-8 max-w-3xl text-4xl sm:text-5xl font-semibold tracking-tight text-slate-950 dark:text-white">
              Professional Customer Support That Grows Your Business
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.1 }} className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Outsource customer care to an expert team trained for modern SaaS, ecommerce, and high-touch industries with measurable results.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.15 }} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/20 transition hover:bg-brand-800">
                Get Started
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                Book Free Consultation
              </Link>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative">
            <div className="card-surface relative overflow-hidden p-6 shadow-soft">
              <div className="absolute -left-10 -top-14 h-36 w-36 rounded-full bg-sky-200/80 blur-3xl" />
              <div className="absolute -right-8 top-6 h-24 w-24 rounded-full bg-brand-200/70 blur-3xl" />
              <div className="relative grid gap-4 rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Live Support</p>
                    <h3 className="mt-3 text-2xl font-semibold">Support agents on standby</h3>
                  </div>
                  <div className="rounded-3xl bg-slate-800 px-3 py-2 text-xs uppercase tracking-[0.24em] text-slate-300">24/7</div>
                </div>
                <div className="space-y-4">
                  <div className="rounded-3xl bg-slate-900/90 p-4">
                    <p className="text-sm text-slate-300">Joining every customer conversation with friendly, professional care.</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-3xl bg-slate-900/90 p-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Average answer time</p>
                      <p className="mt-2 text-2xl font-semibold">1.8 min</p>
                    </div>
                    <div className="rounded-3xl bg-slate-900/90 p-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Client satisfaction</p>
                      <p className="mt-2 text-2xl font-semibold">4.9/5</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/95 p-4 text-slate-900 shadow-soft">
                  <div className="inline-flex items-center gap-3 text-brand-700">
                    <CheckCircle2 size={20} />
                    <span className="font-semibold">Fast onboarding</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">Launch in under two weeks with custom training and scripting.</p>
                </div>
                <div className="rounded-3xl bg-white/95 p-4 text-slate-900 shadow-soft">
                  <div className="inline-flex items-center gap-3 text-brand-700">
                    <LifeBuoy size={20} />
                    <span className="font-semibold">Live channel support</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">Chat, email, phone and appointment scheduling in one team.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
