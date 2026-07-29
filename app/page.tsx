import Link from 'next/link';
import { 
  FileText, 
  Briefcase, 
  Building2, 
  Sparkles, 
  ArrowRight,
  CheckCircle,
  Target,
  Users
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl px-6 py-16 sm:px-8 sm:py-24">
        {/* Animated gradient background */}
        <div className="absolute inset-0 animate-gradient bg-gradient-xy" />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            AI-Powered Resume & Interview Assistant
          </h1>
          <p className="mt-6 text-lg text-sky-100 sm:text-xl">
            Create ATS-friendly resumes, track job applications, and prepare for interviews with intelligent AI assistance.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 font-semibold text-sky-700 transition hover:bg-sky-50"
            >
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center justify-center rounded-full border-2 border-white px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Build Resume
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              Everything you need to land your dream job
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              From resume creation to interview preparation, we've got you covered.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<FileText className="h-8 w-8" />}
              title="ATS-Friendly Resumes"
              description="Create professional resumes that pass applicant tracking systems and impress recruiters."
              color="bg-sky-100 text-sky-600 dark:bg-sky-900 dark:text-sky-300"
            />
            <FeatureCard
              icon={<Briefcase className="h-8 w-8" />}
              title="Job Application Tracking"
              description="Track all your job applications in one place with status updates and notes."
              color="bg-emerald-100 text-emerald-600 dark:bg-emerald-900 dark:text-emerald-300"
            />
            <FeatureCard
              icon={<Sparkles className="h-8 w-8" />}
              title="AI Interview Prep"
              description="Get personalized interview questions, tips, and practice sessions powered by AI."
              color="bg-violet-100 text-violet-600 dark:bg-violet-900 dark:text-violet-300"
            />
            <FeatureCard
              icon={<Building2 className="h-8 w-8" />}
              title="Company Directory"
              description="Browse curated company profiles and discover new opportunities."
              color="bg-amber-100 text-amber-600 dark:bg-amber-900 dark:text-amber-300"
            />
            <FeatureCard
              icon={<Target className="h-8 w-8" />}
              title="Goal Tracking"
              description="Set career goals and track your progress with detailed analytics."
              color="bg-rose-100 text-rose-600 dark:bg-rose-900 dark:text-rose-300"
            />
            <FeatureCard
              icon={<Users className="h-8 w-8" />}
              title="Career Resources"
              description="Access guides, templates, and expert advice to accelerate your career."
              color="bg-cyan-100 text-cyan-600 dark:bg-cyan-900 dark:text-cyan-300"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-slate-50 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              How Remo Works
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              Three simple steps to accelerate your job search
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <StepCard
              step="1"
              title="Build Your Resume"
              description="Use our AI-powered resume builder to create a professional, ATS-friendly resume in minutes."
            />
            <StepCard
              step="2"
              title="Browse & Apply"
              description="Explore curated job listings, save opportunities, and track your applications."
            />
            <StepCard
              step="3"
              title="Ace Interviews"
              description="Prepare with AI-generated questions, tips, and personalized feedback when you get shortlisted."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="rounded-3xl bg-slate-900 px-6 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to accelerate your career?
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Join thousands of job seekers who have landed their dream jobs with Remo.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-full bg-sky-600 px-8 py-4 font-semibold text-white transition hover:bg-sky-700"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-400">No credit card required • Free forever plan available</p>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, color }: { icon: React.ReactNode; title: string; description: string; color: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-900">
      <div className={`inline-flex rounded-xl p-3 ${color}`}>{icon}</div>
      <h3 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-slate-600 dark:text-slate-300">{description}</p>
    </div>
  );
}

function StepCard({ step, title, description }: { step: string; title: string; description: string }) {
  return (
    <div className="relative">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xl font-bold text-white">
          {step}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-2 text-slate-600 dark:text-slate-300">{description}</p>
        </div>
      </div>
    </div>
  );
}