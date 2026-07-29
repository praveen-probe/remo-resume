'use client';

import Link from 'next/link';
import { 
  FileText, 
  Briefcase, 
  Building2, 
  Calendar, 
  TrendingUp,
  CheckCircle,
  Clock,
  ArrowRight
} from 'lucide-react';
import { mockApplications, jobs, companies } from '../../lib/careerpilot-data';
import formatDateISO from '../../lib/formatDate';

export default function DashboardPage() {
  const stats = [
    {
      label: 'Total Applications',
      value: mockApplications.length,
      icon: <FileText className="w-6 h-6" />,
      color: 'bg-sky-100 text-sky-600 dark:bg-sky-900 dark:text-sky-300',
      href: '/applications'
    },
    {
      label: 'Active Jobs',
      value: jobs.length,
      icon: <Briefcase className="w-6 h-6" />,
      color: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900 dark:text-emerald-300',
      href: '/jobs'
    },
    {
      label: 'Companies',
      value: companies.length,
      icon: <Building2 className="w-6 h-6" />,
      color: 'bg-violet-100 text-violet-600 dark:bg-violet-900 dark:text-violet-300',
      href: '/companies'
    },
    {
      label: 'Interviews Scheduled',
      value: mockApplications.filter(app => app.status === 'Interview Scheduled').length,
      icon: <Calendar className="w-6 h-6" />,
      color: 'bg-amber-100 text-amber-600 dark:bg-amber-900 dark:text-amber-300',
      href: '/interview'
    }
  ];

  const recentApplications = mockApplications.slice(0, 3);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Welcome back! Here's an overview of your job search journey.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-slate-700 dark:bg-slate-900"
          >
            <div className={`inline-flex rounded-xl p-3 ${stat.color}`}>
              {stat.icon}
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{stat.label}</p>
              <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
            </div>
            <ArrowRight className="absolute right-4 top-4 h-5 w-5 text-slate-400 opacity-0 transition-opacity group-hover:opacity-100 dark:text-slate-500" />
          </Link>
        ))}
      </div>

      {/* Recent Applications */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Recent Applications</h2>
          <Link
            href="/applications"
            className="inline-flex items-center gap-1 text-sm font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        
        <div className="mt-6 space-y-4">
          {recentApplications.map((application) => (
            <div
              key={application.id}
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <div className="flex items-center gap-4">
                <div className={`rounded-lg p-2 ${getStatusColor(application.status)}`}>
                  {application.status === 'Interview Scheduled' ? (
                    <Calendar className="h-5 w-5" />
                  ) : application.status === 'Selected' ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <Clock className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">{application.jobTitle}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{application.companyName}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(application.status)}`}>
                  {application.status}
                </span>
                {application.appliedDate && (
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Applied {formatDateISO(application.appliedDate)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Quick Actions</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/resume"
            className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <FileText className="h-5 w-5 text-sky-600" />
            <span className="font-medium text-slate-900 dark:text-white">Build Resume</span>
          </Link>
          <Link
            href="/jobs"
            className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <Briefcase className="h-5 w-5 text-emerald-600" />
            <span className="font-medium text-slate-900 dark:text-white">Browse Jobs</span>
          </Link>
          <Link
            href="/interview"
            className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <TrendingUp className="h-5 w-5 text-violet-600" />
            <span className="font-medium text-slate-900 dark:text-white">Interview Prep</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

function getStatusColor(status: string): string {
  switch (status) {
    case 'Selected':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    case 'Rejected':
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    case 'Interview Scheduled':
    case 'HR Round':
    case 'Technical Round':
    case 'Final Round':
      return 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200';
    default:
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
  }
}
