import Link from 'next/link';
import React from 'react';

export default function Navbar() {
  return (
    <nav className="bg-white border-b">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="font-bold text-xl text-primary">CareerPilot</Link>
        <div className="flex items-center gap-4">
          <Link href="/resume" className="text-gray-700">Resume</Link>
          <Link href="/jobs" className="text-gray-700">Jobs</Link>
          <Link href="/dashboard" className="text-gray-700">Dashboard</Link>
          <Link href="/api/auth/signin" className="px-3 py-1 border rounded text-sm">Sign in</Link>
        </div>
      </div>
    </nav>
  );
}
