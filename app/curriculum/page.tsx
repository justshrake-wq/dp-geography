import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Curriculum' };

const units = [
  {
    id: 'core-1',
    type: 'Core Theme',
    title: 'Populations in Transition',
    status: 'current',
    color: 'bg-forest-600',
    border: 'border-forest-600',
    subtopics: [
      'Population change and demographic transition',
      'Youthful and ageing populations',
      'Gender and population',
      'Migration',
      'Forced migration and internally displaced people',
    ],
    caseStudies: ['Japan (ageing)', 'Bangladesh (migration)', 'Syria (forced migration)'],
  },
  {
    id: 'core-2',
    type: 'Core Theme',
    title: 'Freshwater — Drainage Basins',
    status: 'upcoming',
    color: 'bg-ocean-500',
    border: 'border-ocean-500',
    subtopics: [
      'Hydrological cycle — global and local',
      'Drainage basin systems',
      'Flooding — causes and impacts',
      'Water scarcity and insecurity',
      'Water management',
    ],
    caseStudies: ['Nile River basin', 'Bangladesh flooding', 'Colorado River water conflict'],
  },
  {
    id: 'core-3',
    type: 'Core Theme',
    title: 'Oceans and Coastal Margins',
    status: 'upcoming',
    color: 'bg-ocean-400',
    border: 'border-ocean-400',
    subtopics: [
      'Coastal systems and processes',
      'Coastal erosion and deposition',
      'Sea-level change',
      'Coastal management strategies',
      'Ocean pollution',
    ],
    caseStudies: ['Netherlands sea-level management', 'Holderness coast erosion', 'Maldives'],
  },
  {
    id: 'opt-1',
    type: 'Optional Theme',
    title: 'Urban Environments',
    status: 'upcoming',
    color: 'bg-earth-500',
    border: 'border-earth-500',
    subtopics: [
      'Urban morphology and land use',
      'Urban growth and megacities',
      'Urban poverty and informal settlements',
      'Urban sustainability',
      'Urban management strategies',
    ],
    caseStudies: ['Venice (overtourism)', 'Singapore (planned city)', 'Medellín (urban transformation)'],
  },
];

export default function Curriculum() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-forest-700 mb-2">Curriculum</h1>
        <p className="text-stone-500 max-w-2xl">
          All units follow the same structure: guided notes, key terms, case studies, practice questions, and exam prep. Coming unit by unit through the year.
        </p>
      </div>

      {/* Structure explainer */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <h2 className="text-forest-700 mb-3">Every Unit Contains</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {['Guided Notes', 'Key Terms', 'Case Studies', 'Practice Questions'].map(item => (
            <div key={item} className="bg-parchment-100 rounded-lg py-3 px-2 text-center border border-parchment-200">
              <p className="text-sm font-semibold text-forest-700">{item}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-stone-500 mt-3">
          Consistency matters. You will always know exactly where to find your notes, case studies, and practice questions — whatever the unit.
        </p>
      </div>

      {/* Unit cards */}
      <div className="space-y-4">
        {units.map(({ id, type, title, status, color, border, subtopics, caseStudies }) => (
          <div key={id} className={`bg-white rounded-xl shadow-sm overflow-hidden border-l-4 ${border}`}>
            <div className="p-5">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-semibold text-white px-2 py-0.5 rounded ${color}`}>{type}</span>
                    {status === 'current' && (
                      <span className="text-xs font-semibold bg-earth-300/20 text-earth-500 px-2 py-0.5 rounded-full">
                        Current Unit
                      </span>
                    )}
                  </div>
                  <h2 className="font-serif text-xl text-forest-700">{title}</h2>
                </div>
                {status === 'upcoming' && (
                  <span className="text-xs text-stone-300 bg-stone-50 px-2 py-1 rounded-full flex-shrink-0">Upcoming</span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-2">Subtopics</p>
                  <ul className="space-y-1">
                    {subtopics.map(t => (
                      <li key={t} className="text-sm text-stone-600 flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-stone-300 flex-shrink-0" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-2">Case Studies</p>
                  <ul className="space-y-1">
                    {caseStudies.map(cs => (
                      <li key={cs} className="text-sm text-stone-600 flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-forest-400 flex-shrink-0" />
                        {cs}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {status === 'current' ? (
                <div className="mt-4 pt-4 border-t border-stone-100">
                  <div className="grid grid-cols-4 gap-2">
                    {['Notes', 'Key Terms', 'Case Studies', 'Practice Qs'].map(item => (
                      <div key={item} className="bg-parchment-100 rounded-lg py-2 text-center text-xs font-medium text-stone-400 border border-stone-200 border-dashed">
                        {item}
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-stone-400 mt-2 text-center">Unit content being added during the year</p>
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
