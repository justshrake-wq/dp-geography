import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, Calendar, BarChart2, Lightbulb } from 'lucide-react';

export const metadata: Metadata = { title: 'Course Overview' };

const commandTerms = [
  { term: 'Analyse', def: 'Break down in order to bring out the essential elements or structure.' },
  { term: 'Compare', def: 'Give an account of the similarities between two or more items.' },
  { term: 'Compare and contrast', def: 'Give an account of similarities and differences.' },
  { term: 'Describe', def: 'Give a detailed account or picture of a situation, event, pattern, or process.' },
  { term: 'Discuss', def: 'Offer a considered and balanced review including a range of arguments.' },
  { term: 'Evaluate', def: 'Make an appraisal by weighing up the strengths and limitations.' },
  { term: 'Examine', def: 'Consider an argument or concept in a way that uncovers assumptions and interrelationships.' },
  { term: 'Explain', def: 'Give a detailed account including reasons or causes.' },
  { term: 'Identify', def: 'Provide an answer from a number of possibilities.' },
  { term: 'Justify', def: 'Give valid reasons or evidence to support an answer or conclusion.' },
  { term: 'Outline', def: 'Give a brief account or summary.' },
  { term: 'Suggest', def: 'Propose a solution, hypothesis, or other possible answer.' },
  { term: 'To what extent', def: 'Consider the merits or otherwise of an argument or concept.' },
];

const assessmentComponents = [
  { label: 'Paper 1', detail: 'Core theme short answer + essay', weight: '35%', color: 'bg-forest-600' },
  { label: 'Paper 2', detail: 'Optional themes — structured questions', weight: '30%', color: 'bg-ocean-500' },
  { label: 'Paper 3', detail: 'HL — global interactions essay', weight: '20%', color: 'bg-earth-500' },
  { label: 'Internal Assessment', detail: 'Geographic fieldwork investigation', weight: '20% (SL) / 20% (HL)', color: 'bg-forest-400' },
];

export default function CourseOverview() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-forest-700 mb-2">Course Overview</h1>
        <p className="text-stone-500">IB Diploma Programme Geography · Everything you need to understand the structure of this course.</p>
      </div>

      {/* Tab-style sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-8">

          {/* Syllabus */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-forest-600" />
              <h2 className="text-forest-700">Syllabus</h2>
            </div>
            <div className="space-y-4">
              {[
                {
                  label: 'Core Theme (all students)',
                  topics: [
                    'Populations in Transition',
                    'Freshwater — Drainage Basins',
                    'Oceans and Coastal Margins',
                    'Extreme Environments (HL only)',
                  ],
                  color: 'border-forest-600',
                },
                {
                  label: 'Optional Themes (choose 2 at SL, 3 at HL)',
                  topics: [
                    'Hazards and Disasters',
                    'Leisure, Sport and Tourism',
                    'Food and Health',
                    'Urban Environments',
                  ],
                  color: 'border-ocean-500',
                },
                {
                  label: 'HL Extension — Global Interactions',
                  topics: [
                    'Measuring Development and Well-being',
                    'Patterns in Resource Consumption',
                    'Geopolitics of Resource Ownership',
                    'Environmental Change',
                    'Changing Space — Shrinking World',
                    'Economic Interactions and Flows',
                    'Environmental Change',
                  ],
                  color: 'border-earth-500',
                },
              ].map(({ label, topics, color }) => (
                <div key={label} className={`border-l-4 ${color} pl-4`}>
                  <p className="font-semibold text-forest-700 mb-2 text-sm">{label}</p>
                  <ul className="space-y-1">
                    {topics.map(t => (
                      <li key={t} className="text-sm text-stone-600 flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-stone-300 flex-shrink-0" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Assessment */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <BarChart2 className="w-5 h-5 text-ocean-500" />
              <h2 className="text-forest-700">Assessment Breakdown</h2>
            </div>
            <div className="space-y-3">
              {assessmentComponents.map(({ label, detail, weight, color }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className={`${color} rounded-lg px-3 py-2 text-white font-semibold text-sm min-w-[90px] text-center`}>
                    {label}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-stone-700">{detail}</p>
                    <p className="text-xs text-stone-400">{weight}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Command Terms */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-earth-500" />
              <h2 className="text-forest-700">Command Terms</h2>
            </div>
            <p className="text-sm text-stone-500 mb-4">
              Understanding command terms is essential — they tell you exactly what the examiner wants. Memorize these.
            </p>
            <div className="divide-y divide-stone-100">
              {commandTerms.map(({ term, def }) => (
                <div key={term} className="py-2.5 flex gap-4">
                  <span className="font-semibold text-forest-700 text-sm min-w-[150px]">{term}</span>
                  <span className="text-sm text-stone-600">{def}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar — Calendar */}
        <div className="space-y-6">
          <section className="bg-white rounded-xl shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-forest-600" />
              <h2 className="text-forest-700 text-lg">Calendar</h2>
            </div>
            <p className="text-xs text-stone-400 uppercase font-semibold tracking-widest mb-3">Year 1</p>
            <div className="space-y-2">
              {[
                { month: 'Sep–Oct', topic: 'Geographic Concepts' },
                { month: 'Nov–Dec', topic: 'Populations in Transition' },
                { month: 'Jan–Feb', topic: 'Freshwater — Drainage Basins' },
                { month: 'Mar–Apr', topic: 'Optional Theme 1' },
                { month: 'May–Jun', topic: 'IA Fieldwork' },
              ].map(({ month, topic }) => (
                <div key={month} className="flex justify-between text-sm">
                  <span className="text-stone-400 min-w-[70px]">{month}</span>
                  <span className="text-stone-700 text-right">{topic}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-stone-100">
              <p className="text-xs text-stone-400 uppercase font-semibold tracking-widest mb-3">Year 2</p>
              <div className="space-y-2">
                {[
                  { month: 'Sep–Nov', topic: 'Oceans & Coastal Margins' },
                  { month: 'Nov–Jan', topic: 'Optional Theme 2' },
                  { month: 'Feb–Mar', topic: 'HL Extension' },
                  { month: 'Apr–May', topic: 'Revision & Exam Prep' },
                  { month: 'May', topic: 'IB Exams' },
                ].map(({ month, topic }) => (
                  <div key={month} className="flex justify-between text-sm">
                    <span className="text-stone-400 min-w-[70px]">{month}</span>
                    <span className="text-stone-700 text-right">{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="bg-parchment-100 rounded-xl p-5 border border-parchment-200">
            <p className="text-sm font-semibold text-forest-700 mb-1">Quick links</p>
            <ul className="space-y-1.5 text-sm">
              {[
                ['/concepts', 'Geographic Concepts'],
                ['/ia-hub', 'IA Hub'],
                ['/exam-prep', 'Exam Prep'],
                ['/case-studies', 'Case Studies'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-ocean-500 hover:text-ocean-600 font-medium">
                    {label} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
