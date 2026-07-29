import { SectionHeading } from '../../components/SectionHeading';
import { IndustryCard } from '../../components/IndustryCard';
import { industries } from '../../lib/data';

export default function IndustriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
      <SectionHeading title="Industries" subtitle="Specialized support for the business sectors that require reliable, high-touch customer care." />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {industries.map((industry) => (
          <IndustryCard key={industry.title} industry={industry} />
        ))}
      </div>
    </div>
  );
}
