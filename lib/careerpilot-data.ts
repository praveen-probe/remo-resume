import type { ReactNode } from 'react';
import { 
  Building2, 
  MapPin, 
  DollarSign, 
  Clock, 
  Briefcase, 
  Users, 
  FileText,
  Calendar,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';

export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  location: string;
  website: string;
  description: string;
  jobsCount: number;
}

export interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  location: string;
  type: 'Full-Time' | 'Part-Time' | 'Contract' | 'Remote';
  salary: string;
  description: string;
  requirements: string[];
  postedDate: string;
  applicationUrl: string;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  status: 'Saved' | 'Applied' | 'Assessment' | 'Interview Scheduled' | 'HR Round' | 'Technical Round' | 'Final Round' | 'Selected' | 'Rejected';
  appliedDate: string;
  notes: string;
}

export interface InterviewQuestion {
  id: string;
  category: 'company' | 'technical' | 'hr' | 'behavioral' | 'resume';
  question: string;
  tips: string;
}

export const companies: Company[] = [
  {
    id: '1',
    name: 'Google',
    logo: 'G',
    industry: 'Technology',
    location: 'Mountain View, CA',
    website: 'https://careers.google.com',
    description: 'Technology company specializing in Internet-related services and products.',
    jobsCount: 245
  },
  {
    id: '2',
    name: 'Microsoft',
    logo: 'M',
    industry: 'Technology',
    location: 'Redmond, WA',
    website: 'https://careers.microsoft.com',
    description: 'Multinational technology corporation producing computer software and consumer electronics.',
    jobsCount: 189
  },
  {
    id: '3',
    name: 'Amazon',
    logo: 'A',
    industry: 'E-commerce',
    location: 'Seattle, WA',
    website: 'https://www.amazon.jobs',
    description: 'Multinational technology company focusing on e-commerce, cloud computing, and AI.',
    jobsCount: 312
  },
  {
    id: '4',
    name: 'Meta',
    logo: 'M',
    industry: 'Technology',
    location: 'Menlo Park, CA',
    website: 'https://www.metacareers.com',
    description: 'Technology conglomerate focusing on social media, virtual reality, and metaverse.',
    jobsCount: 156
  },
  {
    id: '5',
    name: 'Apple',
    logo: 'A',
    industry: 'Technology',
    location: 'Cupertino, CA',
    website: 'https://www.apple.com/careers',
    description: 'Technology company designing and manufacturing consumer electronics and software.',
    jobsCount: 178
  },
  {
    id: '6',
    name: 'Netflix',
    logo: 'N',
    industry: 'Entertainment',
    location: 'Los Gatos, CA',
    website: 'https://jobs.netflix.com',
    description: 'Streaming platform and production company creating original content.',
    jobsCount: 89
  },
  {
    id: '7',
    name: 'Tesla',
    logo: 'T',
    industry: 'Automotive',
    location: 'Austin, TX',
    website: 'https://www.tesla.com/careers',
    description: 'Electric vehicle and clean energy company focused on sustainable transportation.',
    jobsCount: 134
  },
  {
    id: '8',
    name: 'Stripe',
    logo: 'S',
    industry: 'Fintech',
    location: 'San Francisco, CA',
    website: 'https://stripe.com/jobs',
    description: 'Financial technology company building economic infrastructure for the internet.',
    jobsCount: 98
  }
];

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    companyId: '1',
    companyName: 'Google',
    location: 'Mountain View, CA',
    type: 'Full-Time',
    salary: '$180,000 - $250,000',
    description: 'Join our team to build scalable systems and innovative solutions that impact billions of users worldwide.',
    requirements: ['5+ years of experience', 'Proficiency in Python/Java/C++', 'Strong problem-solving skills', 'Experience with distributed systems'],
    postedDate: '2024-01-15',
    applicationUrl: 'https://careers.google.com/jobs'
  },
  {
    id: '2',
    title: 'Product Manager',
    companyId: '2',
    companyName: 'Microsoft',
    location: 'Redmond, WA',
    type: 'Full-Time',
    salary: '$150,000 - $200,000',
    description: 'Lead product strategy and roadmap for Azure cloud services, working with engineering and design teams.',
    requirements: ['3+ years of product management experience', 'Technical background preferred', 'Strong communication skills', 'Experience with cloud services'],
    postedDate: '2024-01-14',
    applicationUrl: 'https://careers.microsoft.com'
  },
  {
    id: '3',
    title: 'Frontend Developer',
    companyId: '3',
    companyName: 'Amazon',
    location: 'Seattle, WA',
    type: 'Remote',
    salary: '$140,000 - $180,000',
    description: 'Build user-friendly interfaces for Amazon\'s e-commerce platform using React and modern web technologies.',
    requirements: ['3+ years of frontend development', 'Expert in React/TypeScript', 'Experience with state management', 'Strong CSS skills'],
    postedDate: '2024-01-13',
    applicationUrl: 'https://www.amazon.jobs'
  },
  {
    id: '4',
    title: 'Data Scientist',
    companyId: '4',
    companyName: 'Meta',
    location: 'Menlo Park, CA',
    type: 'Full-Time',
    salary: '$160,000 - $220,000',
    description: 'Apply machine learning and statistical analysis to improve user experience across Meta platforms.',
    requirements: ['PhD or MS in relevant field', 'Expert in Python/ML frameworks', 'Experience with large datasets', 'Strong analytical skills'],
    postedDate: '2024-01-12',
    applicationUrl: 'https://www.metacareers.com'
  },
  {
    id: '5',
    title: 'iOS Developer',
    companyId: '5',
    companyName: 'Apple',
    location: 'Cupertino, CA',
    type: 'Full-Time',
    salary: '$150,000 - $210,000',
    description: 'Develop innovative iOS applications that delight millions of Apple users worldwide.',
    requirements: ['3+ years of iOS development', 'Expert in Swift/Objective-C', 'Experience with UIKit/SwiftUI', 'Strong design sensibility'],
    postedDate: '2024-01-11',
    applicationUrl: 'https://www.apple.com/careers'
  },
  {
    id: '6',
    title: 'DevOps Engineer',
    companyId: '8',
    companyName: 'Stripe',
    location: 'San Francisco, CA',
    type: 'Remote',
    salary: '$170,000 - $230,000',
    description: 'Build and maintain infrastructure that powers global payment processing for millions of businesses.',
    requirements: ['4+ years of DevOps experience', 'Expert in AWS/GCP', 'Experience with Kubernetes', 'Strong automation skills'],
    postedDate: '2024-01-10',
    applicationUrl: 'https://stripe.com/jobs'
  }
];

export const mockApplications: Application[] = [
  {
    id: '1',
    jobId: '1',
    jobTitle: 'Senior Software Engineer',
    companyName: 'Google',
    status: 'Interview Scheduled',
    appliedDate: '2024-01-10',
    notes: 'Phone screen completed well. Technical interview scheduled for next week.'
  },
  {
    id: '2',
    jobId: '3',
    jobTitle: 'Frontend Developer',
    companyName: 'Amazon',
    status: 'Applied',
    appliedDate: '2024-01-12',
    notes: 'Application submitted online. Waiting for response.'
  },
  {
    id: '3',
    jobId: '5',
    jobTitle: 'iOS Developer',
    companyName: 'Apple',
    status: 'Saved',
    appliedDate: '',
    notes: 'Interested in this role. Need to update portfolio first.'
  }
];

export const interviewQuestions: InterviewQuestion[] = [
  {
    id: '1',
    category: 'company',
    question: 'What do you know about our company\'s mission and values?',
    tips: 'Research the company\'s recent initiatives, culture, and how your values align with theirs.'
  },
  {
    id: '2',
    category: 'technical',
    question: 'Explain the difference between REST and GraphQL.',
    tips: 'Focus on data fetching, flexibility, performance, and use cases for each approach.'
  },
  {
    id: '3',
    category: 'hr',
    question: 'Tell me about a time you had to work with a difficult team member.',
    tips: 'Use the STAR method: Situation, Task, Action, Result. Focus on conflict resolution.'
  },
  {
    id: '4',
    category: 'behavioral',
    question: 'Describe a challenging project you led from start to finish.',
    tips: 'Highlight your leadership, problem-solving, and the impact of the project.'
  },
  {
    id: '5',
    category: 'resume',
    question: 'Walk me through your experience with [specific technology from your resume].',
    tips: 'Be prepared to discuss specific projects, challenges faced, and lessons learned.'
  },
  {
    id: '6',
    category: 'technical',
    question: 'How would you optimize a slow database query?',
    tips: 'Discuss indexing, query optimization, caching, and database schema design.'
  },
  {
    id: '7',
    category: 'hr',
    question: 'Where do you see yourself in 5 years?',
    tips: 'Align your goals with the company\'s growth opportunities and your professional development.'
  },
  {
    id: '8',
    category: 'behavioral',
    question: 'Tell me about a time you failed and what you learned from it.',
    tips: 'Be honest, focus on the learning experience, and how you\'ve improved since then.'
  }
];

export const applicationStatuses = [
  'Saved',
  'Applied',
  'Assessment',
  'Interview Scheduled',
  'HR Round',
  'Technical Round',
  'Final Round',
  'Selected',
  'Rejected'
] as const;

export const getStatusIconName = (status: string): string => {
  switch (status) {
    case 'Selected':
      return 'CheckCircle';
    case 'Rejected':
      return 'XCircle';
    case 'Interview Scheduled':
    case 'HR Round':
    case 'Technical Round':
    case 'Final Round':
      return 'AlertCircle';
    default:
      return 'Clock';
  }
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'Selected':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    case 'Rejected':
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    case 'Interview Scheduled':
    case 'HR Round':
    case 'Technical Round':
    case 'Final Round':
      return 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200';
    default:
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
  }
};
