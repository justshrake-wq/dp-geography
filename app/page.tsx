import Link from 'next/link';
import { BookOpen, Map, FlaskConical, FileText, Globe2, Mic, Lightbulb } from 'lucide-react';
import type { Metadata } from 'next';
import HeadlineOfWeek from '@/components/HeadlineOfWeek';

export const metadata: Metadata = {
  title: 'DP Geography — Home',
  description: 'Your complete IB DP Geography course home.',
};

const quickLinks = [
  {
    href: '/curriculum',
    icon: BookOpen,
    label: 'Current Unit',
    desc: 'Core Theme · Populations in Transition',
    color: 'bg-forest-600',
  },
  {
    href: '/ia-hub',
    icon: FlaskConical,
    label: 'IA Hub',
    desc: 'Timeline, RQ help, data collection',
    color: 'bg-ocean-500',
  },
  {
    href: '/case-studies',
    icon: Map,
    label: 'Case Studies',
    desc: 'Population · Climate · Urban · Development',
    color: 'bg-earth-500',
  },
  {
    href: '/exam-prep',
    icon: FileText,
    label: 'Exam Prep',
    desc: 'Papers 1–3 · Command terms · Exemplars',
    color: 'bg-forest-400',
  },
];

const concepts = [
  { slug: 'place', label: 'Place', color: 'bg-forest-600' },
  { slug: 'process', label: 'Process', color: 'bg-ocean-500' },
  { slug: 'power', label: 'Power', color: 'bg-earth-500' },
  { slug: 'possibility', label: 'Possibility', color: 'bg-forest-400' },
  { slug: 'scale', label: 'Scale', color: 'bg-ocean-400' },
  { slug: 'spatial-interaction', label: 'Spatial Interaction', color: 'bg-earth-400' },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-forest-700 via-forest-600 to-ocean-500 text-white">
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 Q45 20 55 30 Q45 40 30 55 Q15 40 5 30 Q15 20 30 5Z' stroke='white' stroke-width='1' fill='none'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
          }}
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="flex justify-center mb-4">
            <Globe2 className="w-12 h-12 text-earth-300" />
          </div>
          <h1 className="text-5xl font-serif font-bold text-white mb-4">
            DP Geography
          </h1>
          <p className="text-lg text-parchment-100/80 max-w-xl mx-auto mb-2">
            IB Diploma Programme · Years 1 &amp; 2
          </p>
          <p className="text-parchment-100/60 text-sm max-w-lg mx-auto">
            Notes · Case Studies · IA Resources · Exam Prep · Current Events
          </p>
        </div>
      </section>

      {/* Quick-access cards */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 -mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickLinks.map(({ href, icon: Icon, label, desc, color }) => (
            <Link
              key={href}
              href={href}
              className="bg-white rounded-xl shadow-md overflow-hidden card-hover group"
            >
              <div className={`${color} p-4 flex items-center gap-3`}>
                <Icon className="w-6 h-6 text-white" />
                <span className="font-serif font-semibold text-white text-lg">{label}</span>
              </div>
              <div className="px-4 py-3">
                <p className="text-sm text-stone-500 leading-snug">{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Geographic Concepts preview */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mt-14">
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="text-2xl font-serif text-forest-700">Geographic Concepts</h2>
          <Link href="/concepts" className="text-sm text-ocean-500 hover:text-ocean-600 font-medium">
            All concepts →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {concepts.map(({ slug, label, color }) => (
            <Link
              key={slug}
              href={`/concepts/${slug}`}
              className="bg-white rounded-lg shadow-sm overflow-hidden card-hover text-center group"
            >
              <div className={`${color} h-2`} />
              <div className="px-2 py-4">
                <span className="text-sm font-semibold text-forest-700 group-hover:text-forest-600">
                  {label}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Headline of the Week + Features row */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Headline of the Week — live from Guardian RSS */}
        <div className="lg:col-span-2">
          <HeadlineOfWeek />
        </div>

        {/* Podcast + SDG sidebar */}
        <div className="flex flex-col gap-4">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="bg-ocean-500 px-4 py-3 flex items-center gap-2">
              <Mic className="w-4 h-4 text-white" />
              <h3 className="font-serif font-semibold text-white text-sm">Podcast Library</h3>
            </div>
            <div className="px-4 py-4">
              <p className="text-xs text-stone-400 uppercase font-semibold tracking-widest mb-2">Coming soon</p>
              <ul className="text-sm text-stone-600 space-y-1.5">
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-forest-400 flex-shrink-0" />
                  Venice — Urban Geography
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-200 flex-shrink-0" />
                  Geographic Concepts series
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-200 flex-shrink-0" />
                  Case study deep dives
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="bg-forest-400 px-4 py-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-white" />
              <h3 className="font-serif font-semibold text-white text-sm">SDG Connections</h3>
            </div>
            <div className="px-4 py-4">
              <p className="text-xs text-stone-500 leading-relaxed">
                Every unit connects to Sustainable Development Goals with discussion questions and TOK links.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course at a glance */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mt-14 mb-8">
        <h2 className="text-2xl font-serif text-forest-700 mb-5">Course at a Glance</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              label: 'Core Theme',
              items: ['Populations in Transition', 'Freshwater — Drainage Basins', 'Oceans and Coastal Margins', 'Extreme Environments'],
              color: 'border-forest-600',
              dot: 'bg-forest-600',
            },
            {
              label: 'Optional Themes',
              items: ['Hazards & Disasters', 'Leisure, Sport & Tourism', 'Food & Health', 'Urban Environments'],
              color: 'border-ocean-500',
              dot: 'bg-ocean-500',
            },
            {
              label: 'HL Extension',
              items: ['Global Interactions', 'Measuring Development', 'Patterns in Resources', 'Geopolitics'],
              color: 'border-earth-500',
              dot: 'bg-earth-500',
            },
          ].map(({ label, items, color, dot }) => (
            <div key={label} className={`bg-white rounded-xl shadow-sm p-5 border-t-4 ${color}`}>
              <h3 className="font-serif font-semibold text-forest-700 mb-3">{label}</h3>
              <ul className="space-y-2">
                {items.map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm text-stone-600">
                    <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${dot}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
