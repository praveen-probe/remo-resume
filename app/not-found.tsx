import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 py-20 text-center">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Page not found</p>
        <h1 className="mt-6 text-5xl font-semibold text-slate-950 dark:text-white">404</h1>
        <p className="mt-4 max-w-xl text-slate-600 dark:text-slate-300">The page you were looking for does not exist or has been moved. Return to the homepage to continue exploring our services.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-800">
          Go back home
        </Link>
      </div>
    </div>
  );
}
