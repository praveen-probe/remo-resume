import { SectionHeading } from '../../components/SectionHeading';
import { BlogList } from '../../components/BlogList';
import { blogPosts } from '../../lib/data';

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
      <SectionHeading title="Blog" subtitle="Insights, tips, and industry updates for modern customer support teams." />
      <p className="mt-5 max-w-2xl text-slate-600 dark:text-slate-300">Explore our latest articles on call center efficiency, customer care strategy, and support operations for growing brands.</p>
      <div className="mt-12">
        <BlogList posts={blogPosts} />
      </div>
    </div>
  );
}
