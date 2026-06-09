import type { Metadata } from 'next';
import Link from 'next/link';
import { FlaskConical, Calendar, HelpCircle, BarChart2, Map, BookCheck, AlertTriangle } from 'lucide-react';

export const metadata: Metadata = { title: 'IA Hub' };

const sections = [
  {
    icon: Calendar,
    title: 'IA Timeline',
    desc: 'Month-by-month schedule from topic selection to final submission. Never miss a deadline.',
    href: '/ia-hub/timeline',
    color: 'bg-forest-600',
    status: 'ready',
  },
  {
    icon: HelpCircle,
    title: 'Choosing a Research Question',
    desc: 'What makes a good RQ? Examples of strong and weak questions, marking criteria explained.',
    href: '/ia-hub/research-question',
    color: 'bg-ocean-500',
    status: 'ready',
  },
  {
    icon: FlaskConical,
    title: 'Data Collection',
    desc: 'Primary vs. secondary data, fieldwork methods, sampling strategies, ethical considerations.',
    href: '/ia-hub/data-collection',
    color: 'bg-earth-500',
    status: 'coming-soon',
  },
  {
    icon: Map,
    title: 'Mapping Techniques',
    desc: 'Choropleth maps, dot maps, flow maps — when to use each and how to create them.',
    href: '/ia-hub/mapping',
    color: 'bg-forest-400',
    status: 'coming-soon',
  },
  {
    icon: BarChart2,
    title: 'Graph Gallery',
    desc: 'Examples of every graph type used in geography IAs with annotation guides.',
    href: '/ia-hub/graph-gallery',
    color: 'bg-ocean-400',
    status: 'coming-soon',
  },
  {
    icon: BookCheck,
    title: 'Sample IAs',
    desc: 'Annotated student IAs at different grade bands — see what earns marks and why.',
    href: '/ia-hub/samples',
    color: 'bg-earth-400',
    status: 'coming-soon',
  },
  {
    icon: AlertTriangle,
    title: 'Common Mistakes',
    desc: 'The most frequent IA errors — and exactly how to avoid them.',
    href: '/ia-hub/mistakes',
    color: 'bg-forest-600',
    status: 'ready',
  },
];

const rubricCriteria = [
  { label: 'A — Fieldwork Question & Geographic Context', marks: 6, desc: 'Clear, focused RQ with geographic context. Demonstrates understanding of geographic theory.' },
  { label: 'B — Methodology', marks: 6, desc: 'Appropriate methods, explained and justified. Addresses sampling, limitations, and ethical issues.' },
  { label: 'C — Results & Analysis', marks: 10, desc: 'Clear presentation of data, appropriate graphs/maps, accurate analysis linked to RQ.' },
  { label: 'D — Conclusion', marks: 4, desc: 'Direct answer to RQ, supported by evidence. Acknowledges limitations.' },
  { label: 'E — Evaluation', marks: 4, desc: 'Critical assessment of methodology and results. Suggests improvements.' },
];

export default function IAHub() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-forest-700 mb-2">IA Hub</h1>
        <p className="text-stone-500 max-w-2xl">
          The Internal Assessment is worth 20% of your final grade. This hub has everything you need — from choosing a research question to submitting your final report.
        </p>
      </div>

      {/* IA at a glance */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <h2 className="text-forest-700 mb-4">IA at a Glance</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Word limit', value: '2,500' },
            { label: 'Weighting', value: '20%' },
            { label: 'Total marks', value: '30' },
            { label: 'Fieldwork days', value: 'Min. 1' },
          ].map(({ label, value }) => (
            <div key={label} className="text-center bg-parchment-100 rounded-lg py-4">
              <p className="text-2xl font-serif font-bold text-forest-700">{value}</p>
              <p className="text-xs text-stone-400 mt-1">{label}</p>
            </div>
          ))}
        </div>

        <h3 className="text-forest-700 mb-3">Marking Rubric</h3>
        <div className="space-y-2">
          {rubricCriteria.map(({ label, marks, desc }) => (
            <div key={label} className="flex gap-4 p-3 bg-parchment-50 rounded-lg border border-parchment-100">
              <div className="text-center min-w-[50px]">
                <p className="text-lg font-serif font-bold text-forest-700">{marks}</p>
                <p className="text-xs text-stone-400">marks</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-forest-700">{label}</p>
                <p className="text-xs text-stone-500 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sections.map(({ icon: Icon, title, desc, href, color, status }) => (
          status === 'ready' ? (
            <Link key={title} href={href} className="bg-white rounded-xl shadow-sm overflow-hidden card-hover group">
              <div className={`${color} p-4 flex items-center gap-3`}>
                <Icon className="w-5 h-5 text-white" />
                <h3 className="font-serif font-semibold text-white">{title}</h3>
              </div>
              <div className="px-5 py-4">
                <p className="text-sm text-stone-500 leading-relaxed">{desc}</p>
              </div>
            </Link>
          ) : (
            <div key={title} className="bg-white rounded-xl shadow-sm overflow-hidden opacity-60">
              <div className={`${color} p-4 flex items-center gap-3`}>
                <Icon className="w-5 h-5 text-white" />
                <h3 className="font-serif font-semibold text-white">{title}</h3>
              </div>
              <div className="px-5 py-4">
                <p className="text-sm text-stone-500 leading-relaxed mb-2">{desc}</p>
                <span className="text-xs font-medium text-stone-300 bg-stone-100 px-2 py-0.5 rounded-full">Coming soon</span>
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  );
}
