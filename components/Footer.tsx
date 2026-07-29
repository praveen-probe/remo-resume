import Link from 'next/link';
import { Linkedin, Twitter, Github } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-200 dark:border-slate-800">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:px-8 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-sky-400">Remo</p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">AI-powered resume builder and interview assistant to help you land your dream job.</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-100">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-400">
            <li><Link href="/" className="transition hover:text-white">Home</Link></li>
            <li><Link href="/dashboard" className="transition hover:text-white">Dashboard</Link></li>
            <li><Link href="/resume" className="transition hover:text-white">Resume Builder</Link></li>
            <li><Link href="/jobs" className="transition hover:text-white">Jobs</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-100">Features</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-400">
            <li><Link href="/interview" className="transition hover:text-white">Interview Prep</Link></li>
            <li><Link href="/applications" className="transition hover:text-white">Application Tracker</Link></li>
            <li><Link href="/companies" className="transition hover:text-white">Companies</Link></li>
            <li><Link href="/resources" className="transition hover:text-white">Resources</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-100">Connect</h3>
          <p className="mt-5 text-sm text-slate-400">hello@careerpilot.com</p>
          <div className="mt-5 flex items-center gap-4 text-slate-400">
            <Link href="#" className="transition hover:text-white"><Twitter size={18} /></Link>
            <Link href="#" className="transition hover:text-white"><Linkedin size={18} /></Link>
            <Link href="#" className="transition hover:text-white"><Github size={18} /></Link>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-900/80 py-5 text-center text-sm text-slate-500">© {new Date().getFullYear()} Remo. All rights reserved.</div>
    </footer>
  );
}
