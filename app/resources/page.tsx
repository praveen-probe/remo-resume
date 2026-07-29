'use client';

import Link from 'next/link';
import { 
  BookOpen, 
  FileText, 
  Video, 
  Download,
  ExternalLink,
  ArrowRight
} from 'lucide-react';

export default function ResourcesPage() {
  const resources = [
    {
      id: '1',
      title: 'Resume Writing Guide',
      description: 'Comprehensive guide to writing ATS-friendly resumes that get noticed by recruiters.',
      type: 'guide',
      icon: <FileText className="h-6 w-6" />,
      category: 'Resume'
    },
    {
      id: '2',
      title: 'Interview Preparation Checklist',
      description: 'A complete checklist to ensure you\'re fully prepared for your next interview.',
      type: 'checklist',
      icon: <BookOpen className="h-6 w-6" />,
      category: 'Interview'
    },
    {
      id: '3',
      title: 'STAR Method Examples',
      description: 'Real-world examples of using the STAR method to answer behavioral questions.',
      type: 'examples',
      icon: <Video className="h-6 w-6" />,
      category: 'Interview'
    },
    {
      id: '4',
      title: 'Salary Negotiation Tips',
      description: 'Learn how to negotiate your salary effectively and get the compensation you deserve.',
      type: 'guide',
      icon: <Download className="h-6 w-6" />,
      category: 'Career'
    },
    {
      id: '5',
      title: 'LinkedIn Profile Optimization',
      description: 'Tips to optimize your LinkedIn profile for maximum visibility and recruiter engagement.',
      type: 'guide',
      icon: <FileText className="h-6 w-6" />,
      category: 'Personal Branding'
    },
    {
      id: '6',
      title: 'Cover Letter Templates',
      description: 'Professional cover letter templates for various industries and experience levels.',
      type: 'template',
      icon: <Download className="h-6 w-6" />,
      category: 'Resume'
    }
  ];

  const articles = [
    {
      id: '1',
      title: '10 Common Resume Mistakes to Avoid',
      excerpt: 'Learn about the most common resume mistakes and how to fix them to improve your chances.',
      readTime: '5 min read',
      category: 'Resume'
    },
    {
      id: '2',
      title: 'How to Answer "Tell Me About Yourself"',
      excerpt: 'Master the art of introducing yourself in interviews with this comprehensive guide.',
      readTime: '7 min read',
      category: 'Interview'
    },
    {
      id: '3',
      title: 'Technical Interview Preparation Guide',
      excerpt: 'A detailed guide to preparing for technical interviews at top tech companies.',
      readTime: '12 min read',
      category: 'Interview'
    },
    {
      id: '4',
      title: 'Building Your Professional Network',
      excerpt: 'Strategies for building and maintaining a strong professional network.',
      readTime: '8 min read',
      category: 'Career'
    }
  ];

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Career Resources</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Guides, templates, and articles to accelerate your career growth
        </p>
      </div>

      {/* Featured Resources */}
      <section>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">Featured Resources</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </section>

      {/* Articles */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Latest Articles</h2>
          <Link
            href="#"
            className="inline-flex items-center gap-1 text-sm font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="space-y-4">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Quick Links</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <QuickLink
            title="Resume Builder"
            description="Create your professional resume"
            href="/resume"
          />
          <QuickLink
            title="Interview Prep"
            description="Practice with AI-generated questions"
            href="/interview"
          />
          <QuickLink
            title="Job Listings"
            description="Browse curated opportunities"
            href="/jobs"
          />
          <QuickLink
            title="Application Tracker"
            description="Manage your job applications"
            href="/applications"
          />
        </div>
      </section>
    </div>
  );
}

function ResourceCard({ resource }: { resource: { id: string; title: string; description: string; type: string; icon: React.ReactNode; category: string } }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-600 dark:bg-sky-900 dark:text-sky-300">
          {resource.icon}
        </div>
        <div className="flex-1">
          <span className="inline-flex rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300 mb-2">
            {resource.category}
          </span>
          <h3 className="font-semibold text-slate-900 dark:text-white">{resource.title}</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{resource.description}</p>
          <button className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300">
            <ExternalLink className="h-4 w-4" />
            View Resource
          </button>
        </div>
      </div>
    </div>
  );
}

function ArticleCard({ article }: { article: { id: string; title: string; excerpt: string; readTime: string; category: string } }) {
  return (
    <Link
      href="#"
      className="block rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-sky-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-600"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <span className="inline-flex rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300 mb-2">
            {article.category}
          </span>
          <h3 className="font-semibold text-slate-900 dark:text-white">{article.title}</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{article.excerpt}</p>
        </div>
        <ArrowRight className="h-5 w-5 text-slate-400 shrink-0" />
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span>{article.readTime}</span>
      </div>
    </Link>
  );
}

function QuickLink({ title, description, href }: { title: string; description: string; href: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-4 rounded-xl border border-slate-200 p-4 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-600 dark:bg-sky-900 dark:text-sky-300">
        <ArrowRight className="h-5 w-5" />
      </div>
      <div>
        <h3 className="font-medium text-slate-900 dark:text-white">{title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">{description}</p>
      </div>
    </Link>
  );
}
