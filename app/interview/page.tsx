'use client';

import { useState } from 'react';
import { 
  MessageSquare, 
  Lightbulb, 
  BookOpen,
  CheckCircle,
  Target,
  Brain,
  Filter
} from 'lucide-react';
import { interviewQuestions, mockApplications } from '../../lib/careerpilot-data';

export default function InterviewPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null);

  const hasInterviewScheduled = mockApplications.some(app => app.status === 'Interview Scheduled');

  const categories = [
    { id: 'all', label: 'All Questions', icon: <BookOpen className="h-5 w-5" /> },
    { id: 'company', label: 'Company-Specific', icon: <Target className="h-5 w-5" /> },
    { id: 'technical', label: 'Technical', icon: <Brain className="h-5 w-5" /> },
    { id: 'hr', label: 'HR Questions', icon: <MessageSquare className="h-5 w-5" /> },
    { id: 'behavioral', label: 'Behavioral', icon: <Lightbulb className="h-5 w-5" /> },
    { id: 'resume', label: 'Resume-Based', icon: <CheckCircle className="h-5 w-5" /> }
  ];

  const filteredQuestions = selectedCategory === 'all' 
    ? interviewQuestions 
    : interviewQuestions.filter(q => q.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">AI Interview Assistant</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Prepare for your interviews with AI-powered questions and tips
        </p>
      </div>

      {!hasInterviewScheduled && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 dark:border-amber-800 dark:bg-amber-900/20">
          <div className="flex items-start gap-4">
            <Lightbulb className="h-6 w-6 text-amber-600 dark:text-amber-400 shrink-0" />
            <div>
              <h3 className="font-semibold text-amber-900 dark:text-amber-100">Interview Assistant Unlocked</h3>
              <p className="mt-1 text-sm text-amber-800 dark:text-amber-200">
                The full AI interview preparation features unlock when you have an interview scheduled. 
                You can still browse practice questions below.
              </p>
              <a
                href="/jobs"
                className="mt-3 inline-block text-sm font-medium text-amber-700 hover:text-amber-800 dark:text-amber-300 dark:hover:text-amber-200"
              >
                Browse jobs to get interviews →
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <Filter className="h-5 w-5 text-slate-400 shrink-0" />
        <div className="flex gap-2">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                selectedCategory === category.id
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {category.icon}
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Questions Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {filteredQuestions.map((question) => (
          <QuestionCard
            key={question.id}
            question={question}
            isSelected={selectedQuestion === question.id}
            onClick={() => setSelectedQuestion(selectedQuestion === question.id ? null : question.id)}
          />
        ))}
      </div>

      {/* Interview Tips Section */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Interview Preparation Tips</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <TipCard
            title="Research the Company"
            description="Learn about the company's mission, values, recent news, and culture. This shows genuine interest."
          />
          <TipCard
            title="Practice STAR Method"
            description="Structure your behavioral answers using Situation, Task, Action, Result for clear, compelling responses."
          />
          <TipCard
            title="Prepare Questions"
            description="Have thoughtful questions ready for the interviewer. This demonstrates engagement and critical thinking."
          />
          <TipCard
            title="Mock Interviews"
            description="Practice with friends or use AI tools to simulate real interview scenarios and build confidence."
          />
        </div>
      </div>
    </div>
  );
}

function QuestionCard({ question, isSelected, onClick }: { question: typeof interviewQuestions[0]; isSelected: boolean; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer rounded-2xl border p-6 transition-all ${
        isSelected
          ? 'border-sky-500 bg-sky-50 dark:border-sky-400 dark:bg-sky-900/20'
          : 'border-slate-200 bg-white hover:border-sky-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-600'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`rounded-lg p-2 ${isSelected ? 'bg-sky-100 text-sky-600 dark:bg-sky-800 dark:text-sky-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>
          <MessageSquare className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <span className="inline-flex rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300 mb-2">
            {question.category}
          </span>
          <h3 className="font-medium text-slate-900 dark:text-white">{question.question}</h3>
          {isSelected && (
            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                <span className="font-semibold">Tip:</span> {question.tips}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TipCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
      <h3 className="font-medium text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{description}</p>
    </div>
  );
}
