import Link from 'next/link';
import { Globe2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-forest-700 text-parchment-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 font-serif font-semibold text-white mb-2">
            <Globe2 className="w-4 h-4 text-earth-300" />
            DP Geography
          </div>
          <p className="text-sm text-parchment-200/70 leading-relaxed">
            A complete IB DP Geography resource — built for students who want to understand the world, not just pass the exam.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wide mb-3">Course</h4>
          <ul className="space-y-1.5 text-sm">
            {[
              ['/', 'Home'],
              ['/course-overview', 'Course Overview'],
              ['/concepts', 'Geographic Concepts'],
              ['/curriculum', 'Curriculum'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-parchment-200/70 hover:text-white transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wide mb-3">Resources</h4>
          <ul className="space-y-1.5 text-sm">
            {[
              ['/case-studies', 'Case Studies'],
              ['/ia-hub', 'IA Hub'],
              ['/exam-prep', 'Exam Prep'],
              ['/resources', 'Data & Tools'],
              ['/news', 'Geography in the News'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-parchment-200/70 hover:text-white transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-forest-600 py-4 text-center text-xs text-parchment-200/50">
        © {new Date().getFullYear()} DP Geography · IB Diploma Programme
      </div>
    </footer>
  );
}
