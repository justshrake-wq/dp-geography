import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Venice — Urban Case Study' };

const keyStats = [
  { label: 'Population (historic center)', value: '~50,000', note: 'Down from 175,000 in 1950' },
  { label: 'Daily tourists (peak season)', value: '~80,000', note: 'Exceeds resident population' },
  { label: 'Annual visitors', value: '25–30 million', note: 'Pre-pandemic peak' },
  { label: 'Sea level rise since 1900', value: '+26 cm', note: 'Combination of isostasy + climate' },
  { label: 'Acqua alta events/year', value: '~100', note: 'Flooding events > 80 cm threshold' },
  { label: 'MOSE cost', value: '€5.5 billion', note: 'Tidal barrier system, completed 2020' },
];

const examConnections = [
  {
    paper: 'Paper 2',
    topic: 'Urban Environments',
    command: 'Evaluate',
    question: 'Evaluate the effectiveness of strategies to manage the impacts of tourism in an urban area you have studied.',
  },
  {
    paper: 'Paper 2',
    topic: 'Urban Environments',
    command: 'Discuss',
    question: 'Discuss the challenges of managing urban areas that face competing pressures from tourism and residential needs.',
  },
  {
    paper: 'Paper 1',
    topic: 'Coastal Margins',
    command: 'Examine',
    question: 'Examine the physical and human factors contributing to coastal flooding in a named location.',
  },
];

const conceptLinks = [
  { concept: 'place', label: 'Place', detail: 'Venice\'s unique physical and cultural identity is central to understanding both its appeal and its vulnerability.' },
  { concept: 'power', label: 'Power', detail: 'Who controls the tourism economy? UNESCO, the Italian state, the cruise industry, and local government all exercise power with conflicting priorities.' },
  { concept: 'possibility', label: 'Possibility', detail: 'Can Venice sustain its identity as a living city rather than a museum? Policy choices will determine the answer.' },
  { concept: 'process', label: 'Process', detail: 'Isostatic subsidence, sea-level rise, and overtourism are all ongoing processes reshaping the city.' },
];

export default function VeniceCaseStudy() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <div className="text-sm text-stone-400 mb-6">
        <Link href="/case-studies" className="hover:text-forest-600">Case Studies</Link>
        <span className="mx-2">›</span>
        <span className="text-stone-500">Urban</span>
        <span className="mx-2">›</span>
        <span className="text-earth-500">Venice</span>
      </div>

      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-8">
        <div className="bg-earth-500 px-8 py-8">
          <p className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-1">Urban Case Study</p>
          <h1 className="text-white font-serif font-bold text-5xl mb-2">Venice</h1>
          <p className="text-white/80 text-lg">Over-tourism, flooding, and the politics of place identity</p>
        </div>
        <div className="px-8 py-6">
          <p className="text-stone-700 leading-relaxed max-w-3xl">
            Venice is simultaneously one of the world's most celebrated urban environments and one of its most threatened. The city's lagoon setting, medieval streetscapes, and cultural heritage attract tens of millions of visitors annually — but those same forces are hollowing out resident life, accelerating physical decay, and raising fundamental questions about who a city is for.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">

          {/* Physical Geography */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-forest-700 mb-4">Physical Geography</h2>
            <div className="prose-geo">
              <p>Venice occupies 118 small islands in a shallow lagoon at the northern end of the Adriatic Sea. The city was built over more than a thousand years on wooden piles driven into tidal mudflats — a remarkable feat of engineering that remains the foundation of the city today.</p>
              <p><strong>The flooding problem</strong> has two causes: subsidence and sea-level rise. Venice has been slowly sinking since the 20th century, partly through natural sediment compaction and partly due to groundwater extraction (now halted). At the same time, sea levels in the northern Adriatic are rising due to climate change. The combination means that acqua alta (high water) events that once occurred a few times per year now happen nearly 100 times annually.</p>
              <p>The <strong>MOSE project</strong> — a system of 78 inflatable flap gates across three lagoon inlets — was completed in 2020 after decades of delays and corruption scandals. When sea levels are forecast to exceed 110 cm, the gates are raised, blocking tidal inflow. It works, but it was designed for the climate of 2000, not 2050.</p>
            </div>
          </section>

          {/* Overtourism */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-forest-700 mb-4">The Overtourism Crisis</h2>
            <div className="prose-geo">
              <p>Venice's population crisis is stark: in 1950, approximately 175,000 people lived in the historic center (centro storico). Today, fewer than 50,000 remain. Every week the city loses more residents as apartments are converted to Airbnbs and commercial rents price out local businesses.</p>
              <p><strong>The day-tripper problem</strong> is particularly acute. Most visitors arrive on cruise ships or day buses, spend a few hours taking photographs, spend little money locally, and leave. The economic benefit to residents is minimal while the environmental and social costs are high — overcrowded bridges, eroded canals, and the transformation of every street-level commercial space into souvenir shops and overpriced restaurants.</p>
              <p>In 2024, Venice introduced a <strong>day-tripper entry fee</strong> of €5 on peak days — the first such fee in a major European city. Early evidence suggests it has not significantly reduced visitor numbers. Critics argue the fee is too low and too administratively complex to work at scale. Supporters argue it establishes a principle that can be developed.</p>
            </div>
          </section>

          {/* Management Strategies */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-forest-700 mb-4">Management Strategies</h2>
            <div className="space-y-4">
              {[
                {
                  label: 'MOSE Tidal Barrier',
                  type: 'Physical / Engineering',
                  eval: 'Effective at preventing flooding above 110 cm. Does not address gradual sea-level rise. Maintenance costs are very high. Does not solve the fundamental problem of the city sinking relative to sea level.',
                  effectiveness: 'Partial',
                },
                {
                  label: 'Day-Tripper Entry Fee (2024)',
                  type: 'Economic / Regulatory',
                  eval: 'First of its kind in Europe. Too early to fully evaluate. €5 fee is widely seen as insufficient to deter budget tourists. May be more effective as part of a broader regulatory package.',
                  effectiveness: 'Limited',
                },
                {
                  label: 'Cruise Ship Ban from Historic Center',
                  type: 'Regulatory',
                  eval: 'Large cruise ships were diverted from St. Mark\'s Basin from 2021. Reduces physical damage to canal infrastructure and visual intrusion. Ships now dock at industrial port — still accessible by shuttle.',
                  effectiveness: 'Moderate',
                },
                {
                  label: 'Resident Incentive Programs',
                  type: 'Social / Economic',
                  eval: 'City government has trialled subsidies for residents who commit to living in the historic center. Scale is too small to reverse demographic decline but signals political intent.',
                  effectiveness: 'Limited',
                },
              ].map(({ label, type, eval: evaluation, effectiveness }) => (
                <div key={label} className="border border-stone-200 rounded-lg p-4">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <p className="font-semibold text-forest-700 text-sm">{label}</p>
                      <p className="text-xs text-stone-400">{type}</p>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full flex-shrink-0 ${
                      effectiveness === 'Partial' ? 'bg-earth-300/20 text-earth-500' :
                      effectiveness === 'Moderate' ? 'bg-forest-400/20 text-forest-600' :
                      'bg-stone-100 text-stone-400'
                    }`}>
                      {effectiveness}
                    </span>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed">{evaluation}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Exam Connections */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-forest-700 mb-4">Exam Connections</h2>
            <div className="space-y-4">
              {examConnections.map(({ paper, topic, command, question }) => (
                <div key={question} className="bg-parchment-100 rounded-lg p-4 border border-parchment-200">
                  <div className="flex gap-2 mb-2">
                    <span className="text-xs bg-forest-600 text-white px-2 py-0.5 rounded font-semibold">{paper}</span>
                    <span className="text-xs bg-ocean-500 text-white px-2 py-0.5 rounded font-semibold">{topic}</span>
                    <span className="text-xs bg-earth-500 text-white px-2 py-0.5 rounded font-semibold">{command}</span>
                  </div>
                  <p className="text-sm text-stone-700 italic">"{question}"</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Key Stats */}
          <div className="bg-white rounded-xl shadow-sm p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">Key Statistics</p>
            <div className="space-y-3">
              {keyStats.map(({ label, value, note }) => (
                <div key={label} className="border-b border-stone-100 pb-3 last:border-0 last:pb-0">
                  <p className="text-xs text-stone-400 mb-0.5">{label}</p>
                  <p className="font-semibold text-forest-700">{value}</p>
                  <p className="text-xs text-stone-400">{note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Concept Links */}
          <div className="bg-white rounded-xl shadow-sm p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">Concept Connections</p>
            <div className="space-y-3">
              {conceptLinks.map(({ concept, label, detail }) => (
                <div key={concept}>
                  <Link href={`/concepts/${concept}`} className="text-sm font-semibold text-forest-600 hover:underline">{label} →</Link>
                  <p className="text-xs text-stone-500 mt-0.5 leading-snug">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Podcast */}
          <div className="bg-ocean-500 rounded-xl p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-2">Podcast</p>
            <p className="font-serif font-semibold text-lg mb-1">Venice Deep Dive</p>
            <p className="text-sm text-white/70">Listen to the full podcast episode covering Venice's geography, history, and future.</p>
            <div className="mt-3 bg-white/10 rounded-lg px-3 py-2 text-xs text-white/50 text-center">
              Coming soon
            </div>
          </div>

          {/* Map placeholder */}
          <div className="bg-white rounded-xl shadow-sm p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">Location</p>
            <div className="bg-parchment-100 rounded-lg aspect-video flex items-center justify-center border border-parchment-200 border-dashed">
              <p className="text-xs text-stone-400">Map — coming soon</p>
            </div>
            <p className="text-xs text-stone-400 mt-2 text-center">Northern Adriatic, Italy · 45.4°N 12.3°E</p>
          </div>
        </div>
      </div>
    </div>
  );
}
