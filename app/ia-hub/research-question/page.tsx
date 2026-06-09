import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Choosing a Research Question' };

const strongRQs = [
  {
    rq: 'To what extent does distance from a central business district affect land use and urban morphology in [named city]?',
    why: 'Measurable, spatially specific, linked to geographic theory (bid-rent theory, urban models), clearly answerable with fieldwork.',
  },
  {
    rq: 'How does the provision of green space vary across socioeconomic groups within [named city], and what are the implications for well-being?',
    why: 'Links two variables (green space, socioeconomics), has a clear geographic dimension, connects to wider issues of environmental justice.',
  },
  {
    rq: 'To what extent is the local beach at [named location] experiencing net sediment loss, and what human and physical factors explain this?',
    why: 'Precise, fieldwork-friendly, requires both primary data collection and theoretical explanation.',
  },
];

const weakRQs = [
  {
    rq: 'Is climate change bad?',
    problem: 'Too broad, no geographic specificity, not answerable through fieldwork.',
  },
  {
    rq: 'Should the government do more about poverty?',
    problem: 'Opinion-based, not geographic, cannot be investigated through primary data.',
  },
  {
    rq: 'What is the geography of Japan?',
    problem: 'No focus, not a question, too general to investigate.',
  },
];

const criteria = [
  { label: 'Geographically focused', desc: 'Does it connect to specific geographic concepts, theories, or processes?' },
  { label: 'Measurable', desc: 'Can you collect data — primary or secondary — that directly answers the question?' },
  { label: 'Spatially specific', desc: 'Does it refer to a named place, area, or spatial relationship?' },
  { label: 'Original', desc: 'Is it your own investigation, not simply summarizing existing information?' },
  { label: 'Feasible', desc: 'Can you realistically collect the data in the time and budget available?' },
  { label: 'Linked to theory', desc: 'Does it connect to geographic models or theories from the course?' },
];

export default function ResearchQuestion() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-sm text-stone-400 mb-6">
        <Link href="/ia-hub" className="hover:text-forest-600">IA Hub</Link>
        <span className="mx-2">›</span>
        <span className="text-ocean-500">Research Question</span>
      </div>

      <h1 className="text-forest-700 mb-2">Choosing a Research Question</h1>
      <p className="text-stone-500 mb-8">Your RQ is the foundation of your entire IA. Getting it right at the start saves enormous time — and marks — later.</p>

      {/* Checklist */}
      <section className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <h2 className="text-forest-700 mb-4">What Makes a Strong RQ?</h2>
        <div className="space-y-3">
          {criteria.map(({ label, desc }) => (
            <div key={label} className="flex gap-3">
              <div className="w-5 h-5 rounded border-2 border-forest-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-forest-700">{label}</p>
                <p className="text-sm text-stone-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Strong examples */}
      <section className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <h2 className="text-forest-700 mb-4">Strong Research Questions</h2>
        <div className="space-y-4">
          {strongRQs.map(({ rq, why }) => (
            <div key={rq} className="border-l-4 border-forest-400 pl-4 py-2">
              <p className="text-sm font-medium text-forest-700 italic mb-1">"{rq}"</p>
              <p className="text-xs text-stone-500 leading-relaxed"><span className="font-semibold text-forest-600">Why this works:</span> {why}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Weak examples */}
      <section className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <h2 className="text-forest-700 mb-4">Weak Research Questions</h2>
        <div className="space-y-4">
          {weakRQs.map(({ rq, problem }) => (
            <div key={rq} className="border-l-4 border-stone-200 pl-4 py-2">
              <p className="text-sm font-medium text-stone-600 italic mb-1">"{rq}"</p>
              <p className="text-xs text-stone-500 leading-relaxed"><span className="font-semibold text-red-500">Problem:</span> {problem}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-parchment-100 rounded-xl p-6 border border-parchment-200">
        <h2 className="text-forest-700 mb-3">The Three-Step Process</h2>
        <div className="space-y-4">
          {[
            { step: '1', title: 'Start with a place or issue', body: 'What geographic place or issue interests you? Start broad — river erosion, urban deprivation, coastal change, migration patterns.' },
            { step: '2', title: 'Add a spatial or temporal comparison', body: 'The best IAs compare: comparing places, comparing over time, or comparing groups. This comparison becomes the structure of your analysis.' },
            { step: '3', title: 'Link to theory', body: 'What geographic model or theory does your question connect to? This gives your investigation depth and shows examiners you understand context.' },
          ].map(({ step, title, body }) => (
            <div key={step} className="flex gap-4">
              <div className="w-7 h-7 rounded-full bg-forest-600 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                {step}
              </div>
              <div>
                <p className="font-semibold text-forest-700 text-sm">{title}</p>
                <p className="text-sm text-stone-600 leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
