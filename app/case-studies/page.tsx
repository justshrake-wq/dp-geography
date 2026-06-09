import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Case Studies' };

export const caseStudyCategories = [
  {
    slug: 'population',
    label: 'Population',
    color: 'bg-forest-600',
    textColor: 'text-forest-700',
    border: 'border-forest-600',
    studies: [
      { slug: 'japan', label: 'Japan', subtitle: 'Ageing population & demographic decline', status: 'ready' },
      { slug: 'india', label: 'India', subtitle: 'Demographic dividend & urbanization', status: 'coming-soon' },
      { slug: 'china', label: 'China', subtitle: 'One-child policy & its long-term effects', status: 'coming-soon' },
    ],
  },
  {
    slug: 'climate',
    label: 'Climate & Coasts',
    color: 'bg-ocean-500',
    textColor: 'text-ocean-500',
    border: 'border-ocean-500',
    studies: [
      { slug: 'bangladesh', label: 'Bangladesh', subtitle: 'Flooding, delta management & adaptation', status: 'coming-soon' },
      { slug: 'netherlands', label: 'Netherlands', subtitle: 'Sea-level rise & managed retreat', status: 'coming-soon' },
      { slug: 'maldives', label: 'Maldives', subtitle: 'Existential threat from sea-level rise', status: 'coming-soon' },
    ],
  },
  {
    slug: 'urban',
    label: 'Urban Environments',
    color: 'bg-earth-500',
    textColor: 'text-earth-500',
    border: 'border-earth-500',
    studies: [
      { slug: 'venice', label: 'Venice', subtitle: 'Over-tourism, flooding & urban identity', status: 'ready' },
      { slug: 'singapore', label: 'Singapore', subtitle: 'Planned urban development & sustainability', status: 'coming-soon' },
      { slug: 'curitiba', label: 'Curitiba', subtitle: 'Sustainable urban planning in the Global South', status: 'coming-soon' },
      { slug: 'medellin', label: 'Medellín', subtitle: 'Urban transformation & social urbanism', status: 'coming-soon' },
    ],
  },
  {
    slug: 'development',
    label: 'Development',
    color: 'bg-forest-400',
    textColor: 'text-forest-600',
    border: 'border-forest-400',
    studies: [
      { slug: 'rwanda', label: 'Rwanda', subtitle: 'Post-conflict development & economic transformation', status: 'coming-soon' },
      { slug: 'south-korea', label: 'South Korea', subtitle: 'Compressed development & industrial transition', status: 'coming-soon' },
      { slug: 'botswana', label: 'Botswana', subtitle: 'Natural resource management & middle-income transition', status: 'coming-soon' },
    ],
  },
];

export default function CaseStudies() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-forest-700 mb-2">Case Study Library</h1>
        <p className="text-stone-500 max-w-2xl">
          Every case study follows the same structure: one-page summary, key statistics, maps, exam connections, and concept links. Built for quick revision and deep study.
        </p>
      </div>

      <div className="space-y-10">
        {caseStudyCategories.map(({ slug, label, color, textColor, border, studies }) => (
          <div key={slug}>
            <div className="flex items-center gap-3 mb-4">
              <div className={`h-1 w-8 rounded-full ${color}`} />
              <h2 className={`font-serif text-2xl ${textColor}`}>{label}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {studies.map(({ slug: studySlug, label: studyLabel, subtitle, status }) => (
                status === 'ready' ? (
                  <Link
                    key={studySlug}
                    href={`/case-studies/${slug}/${studySlug}`}
                    className="bg-white rounded-xl shadow-sm overflow-hidden card-hover group"
                  >
                    <div className={`${color} h-1.5`} />
                    <div className="p-5">
                      <h3 className="font-serif font-semibold text-forest-700 text-lg mb-1">{studyLabel}</h3>
                      <p className="text-sm text-stone-500 leading-snug">{subtitle}</p>
                    </div>
                    <div className="px-5 pb-4">
                      <span className={`text-xs font-semibold ${textColor} group-hover:underline`}>Open case study →</span>
                    </div>
                  </Link>
                ) : (
                  <div key={studySlug} className="bg-white rounded-xl shadow-sm overflow-hidden opacity-60">
                    <div className={`${color} h-1.5`} />
                    <div className="p-5">
                      <h3 className="font-serif font-semibold text-forest-700 text-lg mb-1">{studyLabel}</h3>
                      <p className="text-sm text-stone-500 leading-snug">{subtitle}</p>
                    </div>
                    <div className="px-5 pb-4">
                      <span className="text-xs font-medium text-stone-300 bg-stone-100 px-2 py-0.5 rounded-full">Coming soon</span>
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-parchment-100 rounded-xl p-6 border border-parchment-200">
        <p className="text-sm font-semibold text-forest-700 mb-1">How to use case studies in exams</p>
        <p className="text-sm text-stone-600 leading-relaxed">
          Each case study page includes "Exam Connections" — specific past paper questions this case study answers, with command terms mapped to the depth of response required.
          The best exam answers use case studies as precise evidence, not just examples. Learn the data, not just the story.
        </p>
      </div>
    </div>
  );
}
