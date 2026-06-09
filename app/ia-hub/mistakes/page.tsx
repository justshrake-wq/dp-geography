import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Common IA Mistakes' };

const mistakes = [
  {
    criterion: 'A',
    mistake: 'Research question is too broad or not geographically focused',
    fix: 'Ask: can this be answered entirely through non-geographic analysis? If yes, it\'s not geographic enough. Add spatial specificity and link to a named place.',
    severity: 'high',
  },
  {
    criterion: 'A',
    mistake: 'Geographic context is just background information',
    fix: 'Context must explain WHY this location and WHY this question is geographically significant. Connect to theory from the course.',
    severity: 'medium',
  },
  {
    criterion: 'B',
    mistake: 'Methods described but not justified',
    fix: 'For every method you use, explain WHY it is the most appropriate method for your question. "I used questionnaires because..." not just "I used questionnaires."',
    severity: 'high',
  },
  {
    criterion: 'B',
    mistake: 'Sampling strategy not addressed',
    fix: 'Specify sample size, sampling method (random, systematic, stratified), and justify your choices. Explain what you would do differently if you could.',
    severity: 'medium',
  },
  {
    criterion: 'C',
    mistake: 'Data presented but not analyzed',
    fix: 'A graph without an explanation is worthless in an IA. Every figure must be directly discussed in your text. What does it show? What patterns emerge? What is unexpected?',
    severity: 'high',
  },
  {
    criterion: 'C',
    mistake: 'Analysis doesn\'t link back to the research question',
    fix: 'After every analysis paragraph, ask: "So what does this mean for my RQ?" The answer to that question should be in your text.',
    severity: 'high',
  },
  {
    criterion: 'C',
    mistake: 'Graphs are decorative rather than analytical',
    fix: 'Every graph should serve a specific analytical purpose. If you can\'t explain exactly what insight the graph provides, cut it.',
    severity: 'medium',
  },
  {
    criterion: 'D',
    mistake: 'Conclusion introduces new information',
    fix: 'The conclusion synthesizes — it does not add new case studies, examples, or data. Everything in the conclusion must flow from your analysis.',
    severity: 'medium',
  },
  {
    criterion: 'D',
    mistake: 'Conclusion doesn\'t directly answer the RQ',
    fix: 'Start your conclusion by directly answering your RQ in one sentence. Then build from there.',
    severity: 'high',
  },
  {
    criterion: 'E',
    mistake: 'Evaluation is generic ("I could have used a bigger sample")',
    fix: 'Connect limitations specifically to YOUR investigation. How did THIS limitation affect YOUR analysis? What specific improvement would you make and why would it produce better results?',
    severity: 'high',
  },
  {
    criterion: 'General',
    mistake: 'Exceeds the 2,500 word limit',
    fix: 'Examiners stop reading at 2,500 words. Any content beyond that does not receive marks. Use the word count ruthlessly — cut every sentence that doesn\'t earn marks.',
    severity: 'high',
  },
  {
    criterion: 'General',
    mistake: 'Maps and figures not properly sourced or annotated',
    fix: 'Every map or image must have a source. Your own maps must be clearly labeled with a title, scale, north arrow, and legend. Photos need captions explaining geographic significance.',
    severity: 'medium',
  },
];

export default function CommonMistakes() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-sm text-stone-400 mb-6">
        <Link href="/ia-hub" className="hover:text-forest-600">IA Hub</Link>
        <span className="mx-2">›</span>
        <span className="text-forest-600">Common Mistakes</span>
      </div>

      <h1 className="text-forest-700 mb-2">Common IA Mistakes</h1>
      <p className="text-stone-500 mb-8">The most frequent errors — organized by marking criterion — with specific fixes.</p>

      <div className="space-y-3">
        {mistakes.map(({ criterion, mistake, fix, severity }) => (
          <div key={mistake} className="bg-white rounded-xl shadow-sm p-5">
            <div className="flex items-start gap-3">
              <div className="flex gap-1.5 flex-shrink-0">
                <span className={`text-xs font-bold px-2 py-1 rounded ${
                  criterion === 'General' ? 'bg-stone-100 text-stone-600' : 'bg-forest-100 text-forest-700'
                }`}>
                  {criterion === 'General' ? 'ALL' : `Crit. ${criterion}`}
                </span>
                <span className={`text-xs font-bold px-2 py-1 rounded ${
                  severity === 'high' ? 'bg-red-50 text-red-600' : 'bg-earth-300/20 text-earth-500'
                }`}>
                  {severity === 'high' ? 'High impact' : 'Medium'}
                </span>
              </div>
            </div>
            <p className="font-semibold text-stone-700 text-sm mt-3 mb-2">{mistake}</p>
            <p className="text-sm text-stone-500 leading-relaxed">
              <span className="font-semibold text-forest-600">Fix: </span>{fix}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
