import type { ReactNode } from 'react';
import {
  ArrowRight,
  Briefcase,
  Globe,
  HeartPulse,
  HeartHandshake,
  LifeBuoy,
  Mail,
  Monitor,
  PhoneCall,
  ShieldCheck,
  ShoppingBag,
  Target,
  UserCheck,
  Users,
  Wrench,
  HelpCircle,
  Calendar,
  MessageSquare
} from 'lucide-react';
import type { FAQItem, Industry, JobPosition, Plan, Service, Stat, Testimonial, Benefit, TeamMember, TimelineStep, BlogPost, ServiceIconName } from '../types';

const iconMap: Record<ServiceIconName, ReactNode> = {
  Headset: <Users size={24} />,
  PhoneCall: <PhoneCall size={24} />,
  Wrench: <Wrench size={24} />,
  MessageSquare: <MessageSquare size={24} />,
  Calendar: <Calendar size={24} />,
  Users: <UserCheck size={24} />,
  LifeBuoy: <LifeBuoy size={24} />,
  Mail: <Mail size={24} />,
  Monitor: <Monitor size={24} />,
  HelpCircle: <HelpCircle size={24} />
};

export const services: Service[] = [
  {
    title: 'Inbound Call Support',
    description: 'Friendly agents answer every inbound inquiry with fast routing and brand-aware quality.',
    benefits: ['24/7 availability', 'CRM-compatible intake', 'multilingual support'],
    cta: 'Explore inbound support',
    icon: 'Headset'
  },
  {
    title: 'Outbound Sales',
    description: 'Structured outreach campaigns designed to convert leads into loyal customers.',
    benefits: ['Qualification scripts', 'CRM sync', 'pipeline growth'],
    cta: 'Book a sales audit',
    icon: 'PhoneCall'
  },
  {
    title: 'Technical Support',
    description: 'Tiered troubleshooting for software and hardware issues with a fast escalation path.',
    benefits: ['Knowledge base integration', 'remote diagnostics', 'SLA reporting'],
    cta: 'Learn about tech support',
    icon: 'Wrench'
  },
  {
    title: 'Customer Service',
    description: 'Dedicated care teams that resolve issues, protect retention, and build brand advocacy.',
    benefits: ['Soft-skill training', 'surveys & NPS', 'feedback loops'],
    cta: 'See customer service plans',
    icon: 'MessageSquare'
  },
  {
    title: 'Appointment Scheduling',
    description: 'Structured appointment management for healthcare, real estate, and field service teams.',
    benefits: ['calendar sync', 'reminder workflows', 'rescheduling support'],
    cta: 'Setup scheduling support',
    icon: 'Calendar'
  },
  {
    title: 'Lead Generation',
    description: 'Intent-driven lead capture with expert qualification for B2B and SaaS marketing teams.',
    benefits: ['list enrichment', 'follow-up cadence', 'qualified handoff'],
    cta: 'Start lead generation',
    icon: 'Users'
  },
  {
    title: 'Live Chat Support',
    description: 'Real-time chat agents who convert visitors and answer product questions instantly.',
    benefits: ['chat routing', 'ticket creation', 'conversion insights'],
    cta: 'Activate live chat',
    icon: 'Monitor'
  },
  {
    title: 'Email Support',
    description: 'Professional email management with templated workflows and SLA tracking.',
    benefits: ['inbox triage', 'response metrics', 'brand tone control'],
    cta: 'Review email support',
    icon: 'Mail'
  },
  {
    title: 'Virtual Receptionist',
    description: 'A polished front desk experience that handles calls, messages, and routing seamlessly.',
    benefits: ['call screening', 'message capture', 'customer concierge'],
    cta: 'Schedule receptionist demo',
    icon: 'LifeBuoy'
  },
  {
    title: 'Help Desk',
    description: 'Ticket-driven support for teams needing fast resolution and transparent reporting.',
    benefits: ['issue tracking', 'team escalation', 'analytics dashboard'],
    cta: 'Discover our help desk',
    icon: 'HelpCircle'
  }
];

export const industries: Industry[] = [
  { title: 'Healthcare', description: 'Patient intake, appointment coordination, and support for clinics and telehealth services.', icon: <HeartPulse size={22} /> },
  { title: 'Real Estate', description: 'Lead capture, showing scheduling, and client follow-up for brokers and agents.', icon: <Briefcase size={22} /> },
  { title: 'Ecommerce', description: 'Order assistance, returns management, and proactive customer retention support.', icon: <ShoppingBag size={22} /> },
  { title: 'Finance', description: 'Secure financial service support with compliance and trust-driven agent training.', icon: <ShieldCheck size={22} /> },
  { title: 'Insurance', description: 'Claims intake, policy assistance, and renewal support with empathetic service.', icon: <ShieldCheck size={22} /> },
  { title: 'Education', description: 'Student inquiries, admissions support, and alumni communications for schools.', icon: <UserCheck size={22} /> },
  { title: 'Logistics', description: 'Dispatch coordination, shipment tracking, and carrier support for supply chains.', icon: <Target size={22} /> },
  { title: 'SaaS', description: 'Subscription support, onboarding help, and retention-focused communications.', icon: <Monitor size={22} /> },
  { title: 'Retail', description: 'In-store support, merchandising inquiries, and multichannel customer care.', icon: <ShoppingBag size={22} /> },
  { title: 'Travel', description: 'Booking support, itinerary updates, and traveler assistance around the clock.', icon: <Globe size={22} /> }
];

export const testimonials: Testimonial[] = [
  {
    quote: 'The team at [Your Company Name] transformed our support channel with faster response times and stronger customer satisfaction.',
    author: 'Erica Dawson',
    role: 'COO',
    company: 'Nova Retail'
  },
  {
    quote: 'They helped our SaaS launch with a dependable help desk and a friendly live chat service that increased conversions.',
    author: 'Jason Lee',
    role: 'VP of Growth',
    company: 'Fieldly'
  },
  {
    quote: 'Professional, responsive, and deeply aligned with our brand tone—support that feels like an extension of our own team.',
    author: 'Maria Gonzalez',
    role: 'Head of Operations',
    company: 'Pulse Health'
  }
];

export const stats: Stat[] = [
  { value: '99.2%', label: 'SLA Compliance' },
  { value: '1.8 min', label: 'Average Answer Time' },
  { value: '4.9/5', label: 'Client Satisfaction' },
  { value: '5,400+', label: 'Monthly Conversations' }
];

export const faqs: FAQItem[] = [
  {
    question: 'Do you support companies in multiple time zones?',
    answer: 'Yes. We provide flexible coverage and extended hours so your team can serve customers in North America, EMEA, and APAC with consistent quality.'
  },
  {
    question: 'How do you onboard new clients?',
    answer: 'We begin with a discovery session, review your workflows, and build custom scripts before launching agent training and quality checks.'
  },
  {
    question: 'Can you integrate with our current CRM?',
    answer: 'Our team supports popular CRMs and helpdesk platforms, with API-friendly onboarding for custom systems as needed.'
  },
  {
    question: 'What reporting is included?',
    answer: 'Every account receives weekly performance reports, quality audits, and monthly business reviews to keep voice and chat operations optimized.'
  }
];

export const whyChoose = [
  {
    icon: <ShieldCheck size={24} />,
    title: 'Enterprise-grade security',
    description: 'Data protection and compliance are built into every customer interaction.'
  },
  {
    icon: <HeartHandshake size={24} />,
    title: 'Brand-first training',
    description: 'Agents learn your voice, values, and escalation paths before every campaign launches.'
  },
  {
    icon: <ArrowRight size={24} />,
    title: 'Clear growth focus',
    description: 'Our operations are designed around retention, conversion, and measurable business outcomes.'
  }
];

export const processSteps = [
  {
    title: 'Discovery & Strategy',
    description: 'We build a tailored support blueprint based on your product, customers, and workflow requirements.'
  },
  {
    title: 'Launch & Training',
    description: 'Agents receive deep training, tooling access, and script coaching before taking live calls.'
  },
  {
    title: 'Optimize & Scale',
    description: 'Reporting, refinement, and new channel support keep your service consistent as volume grows.'
  }
];

export const team: TeamMember[] = [
  { name: 'Sofia Morgan', role: 'Founder & CEO', summary: 'A leader with 12 years of customer support operations and SaaS growth experience.' },
  { name: 'David Park', role: 'Director of Client Success', summary: 'Ensures every client launch stays on time with measurable quality metrics.' },
  { name: 'Nia Roberts', role: 'Head of Training', summary: 'Designs agent learning programs for empathy, compliance, and brand consistency.' }
];

export const timeline: TimelineStep[] = [
  { year: '2018', title: 'Company Founded', description: 'Launched with a mission to build modern customer care for fast-moving B2B brands.' },
  { year: '2020', title: 'Expanded Global Teams', description: 'Added 24/7 multilingual support capacity with remote talent across three continents.' },
  { year: '2022', title: 'SaaS Support Practice', description: 'Introduced specialized workflows for subscription businesses and technical support.' },
  { year: '2024', title: '200+ Clients Served', description: 'Delivered high-touch support to healthcare, fintech, logistics, and retail teams.' }
];

export const plans: Plan[] = [
  {
    name: 'Starter',
    price: '$1,200/mo',
    description: 'A lean support package for growing teams and early-stage operations.',
    features: ['Inbound call handling', 'Email ticket triage', 'Performance dashboard'],
    highlighted: false
  },
  {
    name: 'Professional',
    price: '$2,900/mo',
    description: 'Advanced support with sales outreach, tech support, and dedicated onboarding.',
    features: ['Multichannel support', 'Live chat and email', 'Custom reporting', 'Dedicated account manager'],
    highlighted: true
  },
  {
    name: 'Enterprise',
    price: '$5,800/mo',
    description: 'A full-service engagement with SLA commitments and premium optimization support.',
    features: ['24/7 coverage', 'Custom integrations', 'Team scaling', 'Quarterly strategy reviews'],
    highlighted: false
  }
];

export const blogPosts: BlogPost[] = [
  {
    title: 'How call centers improve SaaS customer retention',
    category: 'SaaS',
    excerpt: 'Discover the service playbook that keeps subscription customers happy and lowers churn.',
    author: 'Olivia Bennett',
    date: 'July 10, 2025'
  },
  {
    title: 'The ROI of outsourcing customer support operations',
    category: 'Operations',
    excerpt: 'Explore cost savings and speed advantages when launching with an experienced support partner.',
    author: 'Aaron Kim',
    date: 'June 18, 2025'
  },
  {
    title: 'Building compliant support for healthcare providers',
    category: 'Healthcare',
    excerpt: 'A guide to secure intake workflows, patient communication, and HIPAA-aware service teams.',
    author: 'Maya Patel',
    date: 'May 5, 2025'
  }
];

export const openPositions: JobPosition[] = [
  { title: 'Customer Support Specialist', location: 'Remote', type: 'Full-Time', summary: 'Deliver thoughtful, first-contact support for enterprise clients in healthcare and finance.' },
  { title: 'Sales Development Representative', location: 'Remote', type: 'Full-Time', summary: 'Drive outbound conversations and qualify leads for high-growth SaaS accounts.' },
  { title: 'Technical Support Analyst', location: 'Remote', type: 'Full-Time', summary: 'Troubleshoot product issues and collaborate with engineering teams for fast resolution.' }
];

export const benefits: Benefit[] = [
  { title: 'Competitive compensation', description: 'A market-aligned package with growth incentives and performance bonuses.' },
  { title: 'Fully remote culture', description: 'Join a distributed team with flexible hours and supportive leadership.' },
  { title: 'Career development', description: 'Training, mentorship, and internal mobility opportunities across operations and sales.' }
];

export const businessHours: Stat[] = [
  { value: 'Mon – Fri', label: '8:00 AM – 8:00 PM' },
  { value: 'Sat', label: '9:00 AM – 3:00 PM' },
  { value: 'Sun', label: 'Closed' }
];

export const contactInfo = {
  phone: '+1 (888) 530-7174',
  email: 'hello@yourcompany.com',
  address: '1201 Harbor Bay Pkwy, Alameda, CA 94502',
  office: 'Headquarters in San Francisco Bay Area'
};

export const iconMapForServices = iconMap;
