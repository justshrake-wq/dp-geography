import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Paper 1 — Exam Prep' };

const paperStructure = [
  {
    section: 'Section A',
    label: 'Core Theme — Short Answer',
    detail: 'Several structured questions on Populations, Freshwater, Oceans, and (HL) Extreme Environments. Each question has parts worth 2–4 marks.',
    tip: 'Read the command term carefully. "State" wants one word or phrase. "Explain" wants a reason.',
  },
  {
    section: 'Section B',
    label: 'Core Theme — Extended Response',
    detail: 'Choose ONE extended response question from a choice of two. Worth 10 marks. Requires case study evidence.',
    tip: 'Plan before you write. 5 minutes planning saves you from going off-track. Structure: intro → 2–3 developed points with evidence → conclusion.',
  },
];

export default function Paper1() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-sm text-stone-400 mb-6">
        <Link href="/exam-prep" className="hover:text-forest-600">Exam Prep</Link>
        <span className="mx-2">›</span>
        <span className="text-forest-600">Paper 1</span>
      </div>

      <div className="bg-forest-600 rounded-xl px-8 py-8 mb-8 text-white">
        <h1 className="text-white font-serif font-bold text-4xl mb-2">Paper 1</h1>
        <p className="text-white/70">Core Theme · 2 hours 15 minutes · 35% of final grade</p>
      </div>

      <div className="space-y-4 mb-8">
        {paperStructure.map(({ section, label, detail, tip }) => (
          <div key={section} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-xs font-bold bg-forest-100 text-forest-700 px-2 py-0.5 rounded">{section}</span>
              <h2 className="font-serif text-lg text-forest-700">{label}</h2>
            </div>
            <p className="text-sm text-stone-600 mb-3 leading-relaxed">{detail}</p>
            <div className="bg-parchment-100 rounded-lg px-4 py-3 border border-parchment-200">
              <p className="text-xs font-semibold text-forest-600 uppercase tracking-widest mb-1">Exam Tip</p>
              <p className="text-sm text-stone-600">{tip}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-forest-700 mb-3">Practice Questions & Exemplars</h2>
        <p className="text-sm text-stone-400 italic">Coming in July — past paper questions with annotated model answers.</p>
      </div>
    </div>
  );
}
