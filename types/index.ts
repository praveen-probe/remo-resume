export interface Service {
  title: string;
  description: string;
  benefits: string[];
  cta: string;
  icon: ServiceIconName;
}

export type ServiceIconName =
  | 'Headset'
  | 'PhoneCall'
  | 'Wrench'
  | 'MessageSquare'
  | 'Calendar'
  | 'Users'
  | 'LifeBuoy'
  | 'Mail'
  | 'Monitor'
  | 'HelpCircle';

import type { ReactNode } from 'react';

export interface Industry {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  summary: string;
}

export interface TimelineStep {
  title: string;
  description: string;
  year: string;
}

export interface Plan {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export interface BlogPost {
  title: string;
  category: string;
  excerpt: string;
  author: string;
  date: string;
}

export interface JobPosition {
  title: string;
  location: string;
  type: string;
  summary: string;
}

export interface Benefit {
  title: string;
  description: string;
}

export interface HourBlock {
  label: string;
  value: string;
}
