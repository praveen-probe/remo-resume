import { SectionHeading } from '../../components/SectionHeading';
import { ServiceCard } from '../../components/ServiceCard';
import { services } from '../../lib/data';

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
      <SectionHeading title="Services" subtitle="A full-service call center offering every customer engagement channel with expert staffing." />
      <p className="mt-5 max-w-2xl text-slate-600 dark:text-slate-300">Whether you need inbound support, outbound outreach, technical help, or appointment scheduling, our teams deliver consistent service across every interaction.</p>

      <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.title} service={service} />
        ))}
      </div>
    </div>
  );
}
