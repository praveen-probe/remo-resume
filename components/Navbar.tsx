'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X, SunMedium, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Resume Builder', href: '/resume' },
  { label: 'Jobs', href: '/jobs' },
  { label: 'Companies', href: '/companies' },
  { label: 'Applications', href: '/applications' },
  { label: 'Interview Prep', href: '/interview' },
  { label: 'Resources', href: '/resources' }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = window.localStorage.getItem('abico-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = stored === 'dark' || (!stored && prefersDark);
    setDarkMode(initial);
    document.documentElement.classList.toggle('dark', initial);
  }, []);

  function toggleTheme() {
    setDarkMode((value) => {
      const next = !value;
      window.localStorage.setItem('abico-theme', next ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', next);
      return next;
    });
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
        <Link href="/" className="inline-flex items-center gap-3 font-semibold text-slate-950 dark:text-white">
          <img src="/logo.svg" alt="Remo" className="h-8 w-auto" />
          <div className="flex flex-col">
            <span className="text-sm leading-tight">Remo</span>
            <span className="text-[10px] font-normal leading-tight text-slate-500 dark:text-slate-400">resume move</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button onClick={toggleTheme} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            {mounted ? darkMode ? <SunMedium size={18} /> : <Moon size={18} /> : <SunMedium size={18} />}
          </button>
          <Link href="/dashboard" className="inline-flex items-center rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700">
            Dashboard
          </Link>
        </div>

        <button onClick={() => setOpen(!open)} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 lg:hidden">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="border-t border-slate-200 bg-white/95 px-6 pb-6 shadow-xl dark:border-slate-700 dark:bg-slate-950/95 lg:hidden">
            <div className="flex flex-col gap-3 py-4">
              {links.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900">
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <button onClick={toggleTheme} className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                {mounted ? darkMode ? <SunMedium size={18} /> : <Moon size={18} /> : <SunMedium size={18} />} {mounted ? (darkMode ? 'Light Mode' : 'Dark Mode') : 'Theme'}
              </button>
              <Link href="/dashboard" className="inline-flex items-center justify-center rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700">
                Dashboard
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
