import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText, BookOpen, Lightbulb, Target } from 'lucide-react';

export const metadata: Metadata = { title: 'Exam Prep' };

const papers = [
  {
    label: 'Paper 1',
    subtitle: 'Core theme — short answer & extended response',
    details: ['2 hours 15 minutes', 'Sections A & B', 'Structured questions + 1 extended essay', 'Covers all Core Theme units'],
    href: '/exam-prep/paper-1',
    color: 'bg-forest-600',
    weight: '35%',
  },
  {
    label: 'Paper 2',
    subtitle: 'Optional themes — structured questions',
    details: ['1 hour 20 minutes (SL) / 1 hour 45 minutes (HL)', 'Choose 2 questions from optional themes', 'Structured answer format'],
    href: '/exam-prep/paper-2',
    color: 'bg-ocean-500',
    weight: '25% SL / 30% HL',
  },
  {
    label: 'Paper 3',
    subtitle: 'HL only — global interactions essay',
    details: ['1 hour 15 minutes', 'Extended analytical essay', 'Global Interactions theme', 'HL students only'],
    href: '/exam-prep/paper-3',
    color: 'bg-earth-500',
    weight: '20% HL',
  },
];

const revisionTopics = [
  { label: 'Command Terms', href: '/course-overview#command-terms', icon: BookOpen },
  { label: 'Geographic Concepts', href: '/concepts', icon: Lightbulb },
  { label: 'Case Study Library', href: '/case-studies', icon: Target },
];

export default function ExamPrep() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-forest-700 mb-2">Exam Prep</h1>
        <p className="text-stone-500 max-w-2xl">
          Paper-by-paper guides, command term practice, exemplar answers, and revision strategies. This section grows as May approaches.
        </p>
      </div>

      {/* Papers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
        {papers.map(({ label, subtitle, details, href, color, weight }) => (
          <div key={label} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className={`${color} px-5 py-5`}>
              <h2 className="font-serif font-bold text-white text-2xl">{label}</h2>
              <p className="text-white/70 text-sm mt-1">{subtitle}</p>
              <div className="mt-3 bg-white/15 rounded-lg px-3 py-1.5 text-white text-sm font-semibold inline-block">
                {weight}
              </div>
            </div>
            <div className="px-5 py-4">
              <ul className="space-y-1.5 mb-4">
                {details.map(d => (
                  <li key={d} className="text-xs text-stone-500 flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-stone-300 flex-shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
              <Link href={href} className={`text-sm font-semibold text-forest-600 hover:underline`}>
                Paper guide →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Revision strategies */}
      <section className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <h2 className="text-forest-700 mb-4">Revision Strategies</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {[
            {
              title: 'Active Recall over Re-reading',
              body: 'Don\'t re-read your notes. Cover them and write down everything you remember. What you can\'t recall is what you need to study. This is the most evidence-backed revision method.',
            },
            {
              title: 'Case Study Cards',
              body: 'For each case study: location, 3 key statistics, 2 physical factors, 2 human factors, 1 management strategy and its effectiveness, 1 exam question it answers.',
            },
            {
              title: 'Practice Under Timed Conditions',
              body: 'Time pressure is different from studying at leisure. Practice answering extended questions in exactly the time you\'ll have in the exam. Learn to plan quickly.',
            },
            {
              title: 'Command Term Drilling',
              body: '"Evaluate" and "Describe" require different answer structures. Practice writing the opening sentence for each command term until it\'s automatic.',
            },
          ].map(({ title, body }) => (
            <div key={title} className="border-l-2 border-forest-200 pl-4">
              <p className="font-semibold text-forest-700 text-sm mb-1">{title}</p>
              <p className="text-sm text-stone-600 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick revision links */}
      <section className="bg-parchment-100 rounded-xl p-6 border border-parchment-200">
        <h2 className="text-forest-700 mb-4">Quick Revision Links</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {revisionTopics.map(({ label, href, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              className="bg-white rounded-lg p-4 shadow-sm flex items-center gap-3 card-hover group"
            >
              <Icon className="w-5 h-5 text-forest-500" />
              <span className="text-sm font-medium text-forest-700 group-hover:underline">{label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Coming soon notice */}
      <div className="mt-8 text-center text-stone-400 text-sm">
        <p>Exemplar answers, mark schemes, and practice questions will be added in July–August.</p>
        <p className="text-xs mt-1">This section becomes the most-visited part of the site during revision season.</p>
      </div>
    </div>
  );
}
