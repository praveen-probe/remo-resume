'use client';

import Link from 'next/link';
import { 
  MapPin, 
  Building2, 
  ExternalLink,
  Globe
} from 'lucide-react';
import { companies } from '../../lib/careerpilot-data';

export default function CompaniesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Company Directory</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Explore top companies and discover new career opportunities
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {companies.map((company) => (
          <CompanyCard key={company.id} company={company} />
        ))}
      </div>
    </div>
  );
}

function CompanyCard({ company }: { company: typeof companies[0] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-600 text-xl font-bold dark:bg-sky-900 dark:text-sky-300">
          {company.logo}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{company.name}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{company.industry}</p>
        </div>
      </div>

      <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{company.description}</p>

      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
          <MapPin className="h-4 w-4" />
          {company.location}
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
          <Building2 className="h-4 w-4" />
          {company.jobsCount} open positions
        </div>
      </div>

      <div className="mt-6 flex gap-2">
        <a
          href={company.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 flex-1 rounded-xl bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-700"
        >
          Visit Website
          <ExternalLink className="h-4 w-4" />
        </a>
        <Link
          href="/jobs"
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          View Jobs
        </Link>
      </div>
    </div>
  );
}
