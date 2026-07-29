'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { BlogPost } from '../types';

interface BlogListProps {
  posts: BlogPost[];
}

export function BlogList({ posts }: BlogListProps) {
  const [query, setQuery] = useState('');
  const categories = useMemo(() => [...new Set(posts.map((post) => post.category))], [posts]);
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const matchesQuery = post.title.toLowerCase().includes(query.toLowerCase()) || post.excerpt.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      return matchesQuery && matchesCategory;
    });
  }, [activeCategory, posts, query]);

  return (
    <section>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-xl flex-1">
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search articles" className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-sm text-slate-900 outline-none shadow-sm transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => setActiveCategory('All')} className={`rounded-full px-4 py-2 text-sm transition ${activeCategory === 'All' ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'}`}>
            All
          </button>
          {categories.map((category) => (
            <button key={category} onClick={() => setActiveCategory(category)} className={`rounded-full px-4 py-2 text-sm transition ${activeCategory === category ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'}`}>
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {filtered.map((post) => (
          <article key={post.title} className="card-surface p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-sky-600">{post.category}</p>
            <h3 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">{post.title}</h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{post.excerpt}</p>
            <div className="mt-5 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
              <span>{post.author}</span>
              <span>{post.date}</span>
            </div>
            <Link href="#" className="mt-6 inline-flex items-center text-sm font-semibold text-brand-700 hover:text-brand-900">
              Read More →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
