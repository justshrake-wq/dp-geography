import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'IA Timeline' };

const timeline = [
  {
    month: 'September',
    year: 'Year 1',
    tasks: [
      'Introduction to the IA — understand what is expected',
      'Review the marking rubric (Criteria A–E)',
      'Begin brainstorming possible geographic questions',
      'Look at sample IAs from previous years',
    ],
    checkpoint: null,
  },
  {
    month: 'October',
    year: 'Year 1',
    tasks: [
      'Narrow down to 2–3 possible research questions',
      'Discuss topic with your teacher — get written feedback',
      'Begin reading around your chosen geographic issue',
      'Identify potential fieldwork site(s)',
    ],
    checkpoint: 'Draft Research Question due',
  },
  {
    month: 'November',
    year: 'Year 1',
    tasks: [
      'Finalize Research Question',
      'Design your methodology — primary and secondary data',
      'Decide on sampling strategy',
      'Plan ethical considerations',
    ],
    checkpoint: 'Approved Research Question',
  },
  {
    month: 'December–January',
    year: 'Year 1',
    tasks: [
      'Fieldwork data collection',
      'Complete all primary data gathering',
      'Collect secondary data sources',
      'Organize and back up all raw data',
    ],
    checkpoint: 'Fieldwork complete',
  },
  {
    month: 'February',
    year: 'Year 1',
    tasks: [
      'Begin data processing and presentation',
      'Create all graphs, maps, and figures',
      'Annotate all visual materials',
      'Begin writing Criteria C (Results & Analysis)',
    ],
    checkpoint: null,
  },
  {
    month: 'March',
    year: 'Year 1',
    tasks: [
      'Complete first draft of full IA',
      'Self-assess against marking rubric',
      'Submit to teacher for one round of feedback',
    ],
    checkpoint: 'First draft due',
  },
  {
    month: 'April–May',
    year: 'Year 1',
    tasks: [
      'Revise based on teacher feedback',
      'Check word count (2,500 maximum)',
      'Proofread and format',
      'Complete final submission',
    ],
    checkpoint: 'Final IA submission',
  },
];

export default function IATimeline() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-sm text-stone-400 mb-6">
        <Link href="/ia-hub" className="hover:text-forest-600">IA Hub</Link>
        <span className="mx-2">›</span>
        <span className="text-forest-600">Timeline</span>
      </div>

      <h1 className="text-forest-700 mb-2">IA Timeline</h1>
      <p className="text-stone-500 mb-8">Your month-by-month guide from topic selection to final submission.</p>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-forest-100" />

        <div className="space-y-6">
          {timeline.map(({ month, year, tasks, checkpoint }, i) => (
            <div key={month} className="relative pl-12">
              {/* Dot */}
              <div className={`absolute left-2.5 top-1 w-3 h-3 rounded-full border-2 border-white ${checkpoint ? 'bg-forest-600' : 'bg-stone-300'}`} />

              <div className="bg-white rounded-xl shadow-sm p-5">
                <div className="flex items-baseline justify-between mb-3">
                  <h2 className="font-serif text-xl text-forest-700">{month}</h2>
                  <span className="text-xs text-stone-400">{year}</span>
                </div>
                <ul className="space-y-1.5 mb-3">
                  {tasks.map(task => (
                    <li key={task} className="flex items-start gap-2 text-sm text-stone-600">
                      <span className="w-1 h-1 rounded-full bg-stone-300 mt-2 flex-shrink-0" />
                      {task}
                    </li>
                  ))}
                </ul>
                {checkpoint && (
                  <div className="bg-forest-600 text-white rounded-lg px-3 py-2 text-sm font-semibold flex items-center gap-2">
                    <span className="text-white/60 text-xs">✓ Checkpoint:</span> {checkpoint}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
