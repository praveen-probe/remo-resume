'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FAQItem } from '../types';

interface FAQAccordionProps {
  item: FAQItem;
}

export function FAQAccordion({ item }: FAQAccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card-surface overflow-hidden border border-slate-200/80 dark:border-slate-700/80">
      <button type="button" onClick={() => setOpen((current) => !current)} className="flex w-full items-center justify-between px-6 py-5 text-left">
        <span className="text-lg font-semibold text-slate-900 dark:text-white">{item.question}</span>
        <ChevronDown className={`transition ${open ? 'rotate-180 text-brand-600' : 'text-slate-400'}`} />
      </button>
      {open && <div className="border-t border-slate-200/80 px-6 py-4 text-slate-600 dark:border-slate-700/80 dark:text-slate-300">{item.answer}</div>}
    </div>
  );
}
