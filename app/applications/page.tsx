'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Calendar, 
  Plus, 
  Edit,
  Trash2,
  Filter
} from 'lucide-react';
import { mockApplications, applicationStatuses, getStatusColor } from '../../lib/careerpilot-data';
import formatDateISO from '../../lib/formatDate';

export default function ApplicationsPage() {
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredApplications = filterStatus === 'All' 
    ? mockApplications 
    : mockApplications.filter(app => app.status === filterStatus);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Application Tracker</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Track and manage all your job applications
          </p>
        </div>
        <Link
          href="/jobs"
          className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 font-medium text-white transition hover:bg-sky-700"
        >
          <Plus className="h-5 w-5" />
          Add Application
        </Link>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <Filter className="h-5 w-5 text-slate-400 shrink-0" />
        <div className="flex gap-2">
          <FilterButton
            label="All"
            isActive={filterStatus === 'All'}
            onClick={() => setFilterStatus('All')}
          />
          {applicationStatuses.map(status => (
            <FilterButton
              key={status}
              label={status}
              isActive={filterStatus === status}
              onClick={() => setFilterStatus(status)}
            />
          ))}
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApplications.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
            <Calendar className="mx-auto h-12 w-12 text-slate-400" />
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">No applications found.</p>
            <Link
              href="/jobs"
              className="mt-4 inline-block text-sky-600 hover:text-sky-700 dark:text-sky-400"
            >
              Browse jobs to start applying →
            </Link>
          </div>
        ) : (
          filteredApplications.map((application) => (
            <ApplicationCard key={application.id} application={application} />
          ))
        )}
      </div>

      <p className="text-center text-sm text-slate-500 dark:text-slate-400">
        Showing {filteredApplications.length} of {mockApplications.length} applications
      </p>
    </div>
  );
}

function FilterButton({ label, isActive, onClick }: { label: string; isActive: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
        isActive
          ? 'bg-sky-600 text-white'
          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
      }`}
    >
      {label}
    </button>
  );
}

function ApplicationCard({ application }: { application: typeof mockApplications[0] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex-1">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              <Calendar className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{application.jobTitle}</h3>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{application.companyName}</p>
            </div>
          </div>

          {application.notes && (
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{application.notes}</p>
          )}

          {application.appliedDate && (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Applied on {formatDateISO(application.appliedDate)}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-3 sm:min-w-[180px]">
          <span className={`inline-flex rounded-full px-3 py-1 text-center text-xs font-medium ${getStatusColor(application.status)}`}>
            {application.status}
          </span>
          <div className="flex gap-2">
            <button className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800">
              <Edit className="h-4 w-4" />
            </button>
            <button className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-red-600 transition hover:bg-red-50 dark:border-slate-700 dark:hover:bg-red-900/20">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
