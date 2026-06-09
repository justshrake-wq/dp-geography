import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Geographic Concepts' };

export const concepts = [
  {
    slug: 'place',
    label: 'Place',
    tagline: 'The unique character of a location and the attachment people form to it.',
    color: 'bg-forest-600',
    border: 'border-forest-600',
    text: 'text-forest-700',
    questions: ['Why do places matter to people?', 'How does place shape identity?'],
  },
  {
    slug: 'process',
    label: 'Process',
    tagline: 'The sequences of events or actions that shape the natural and human world over time.',
    color: 'bg-ocean-500',
    border: 'border-ocean-500',
    text: 'text-ocean-500',
    questions: ['What forces drive change in landscapes?', 'How do processes interact?'],
  },
  {
    slug: 'power',
    label: 'Power',
    tagline: 'The ability of individuals, groups, or institutions to influence spatial outcomes.',
    color: 'bg-earth-500',
    border: 'border-earth-500',
    text: 'text-earth-500',
    questions: ['Who controls geographic space?', 'How does power create inequality?'],
  },
  {
    slug: 'possibility',
    label: 'Possibility',
    tagline: 'The range of potential futures open to places and people through human agency.',
    color: 'bg-forest-400',
    border: 'border-forest-400',
    text: 'text-forest-600',
    questions: ['Can places change their trajectories?', 'What enables or limits futures?'],
  },
  {
    slug: 'scale',
    label: 'Scale',
    tagline: 'The spatial or temporal dimensions at which geographic processes and patterns are studied.',
    color: 'bg-ocean-400',
    border: 'border-ocean-400',
    text: 'text-ocean-500',
    questions: ['Does the scale of analysis change the answer?', 'How do local and global scales interact?'],
  },
  {
    slug: 'spatial-interaction',
    label: 'Spatial Interaction',
    tagline: 'The movement of people, goods, ideas, and energy between places.',
    color: 'bg-earth-400',
    border: 'border-earth-400',
    text: 'text-earth-500',
    questions: ['What drives flows between places?', 'How does distance shape interaction?'],
  },
];

export default function ConceptsIndex() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-forest-700 mb-2">Geographic Concepts</h1>
        <p className="text-stone-500 max-w-2xl">
          The six key concepts underpin every topic in DP Geography. Understanding them deeply — not just defining them — is what separates good geographers from great ones.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {concepts.map(({ slug, label, tagline, color, border, text, questions }) => (
          <Link
            key={slug}
            href={`/concepts/${slug}`}
            className="bg-white rounded-xl shadow-sm overflow-hidden card-hover group"
          >
            <div className={`${color} px-5 py-4`}>
              <h2 className="font-serif font-bold text-white text-2xl">{label}</h2>
            </div>
            <div className="px-5 py-4">
              <p className="text-sm text-stone-600 mb-3 leading-relaxed">{tagline}</p>
              <p className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-2">Essential Questions</p>
              <ul className="space-y-1">
                {questions.map(q => (
                  <li key={q} className={`text-xs ${text} italic`}>{q}</li>
                ))}
              </ul>
            </div>
            <div className={`border-t ${border} border-opacity-20 px-5 py-2.5`}>
              <span className={`text-xs font-semibold ${text} group-hover:underline`}>Explore →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
