import type { ReactNode } from 'react';
import '../styles/globals.css';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const metadata = {
  title: 'Remo — Resume move',
  description: 'Create ATS-friendly resumes, track applications, and prepare for interviews with AI assistance.',
  metadataBase: new URL('https://remo.com'),
  openGraph: {
    title: 'Remo — Resume move',
    description: 'Create ATS-friendly resumes, track applications, and prepare for interviews with AI assistance.',
    type: 'website',
    url: 'https://remo.com',
    siteName: 'Remo',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Remo logo' }]
  },
  icons: {
    icon: '/favicon.ico'
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-white text-slate-900 selection:bg-sky-300 selection:text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
