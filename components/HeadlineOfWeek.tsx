import { fetchFeaturedHeadline, formatRelativeDate } from '@/lib/headlines';
import { Newspaper, ExternalLink } from 'lucide-react';
import Link from 'next/link';

const conceptColors: Record<string, string> = {
  place: 'bg-forest-600',
  process: 'bg-ocean-500',
  power: 'bg-earth-500',
  possibility: 'bg-forest-400',
  scale: 'bg-ocean-400',
  'spatial-interaction': 'bg-earth-400',
};

const conceptLabels: Record<string, string> = {
  place: 'Place',
  process: 'Process',
  power: 'Power',
  possibility: 'Possibility',
  scale: 'Scale',
  'spatial-interaction': 'Spatial Interaction',
};

export default async function HeadlineOfWeek() {
  const headline = await fetchFeaturedHeadline();

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="bg-earth-500 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Newspaper className="w-5 h-5 text-white" />
          <h3 className="font-serif font-semibold text-white">Headline of the Week</h3>
        </div>
        <Link
          href="/news"
          className="text-white/70 text-xs hover:text-white transition-colors"
        >
          All headlines →
        </Link>
      </div>

      {headline ? (
        <div>
          {/* Image */}
          {headline.image && (
            <div className="relative h-44 overflow-hidden bg-stone-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={headline.image}
                alt={headline.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <span className="absolute bottom-2 left-3 text-white/80 text-xs bg-black/40 px-2 py-0.5 rounded-full">
                {headline.sourceLabel}
              </span>
            </div>
          )}

          <div className="p-5">
            {/* Concept tags */}
            {headline.concepts.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-3">
                {headline.concepts.map(c => (
                  <Link
                    key={c}
                    href={`/concepts/${c}`}
                    className={`${conceptColors[c] ?? 'bg-stone-400'} text-white text-xs px-2 py-0.5 rounded-full font-medium hover:opacity-80 transition-opacity`}
                  >
                    {conceptLabels[c] ?? c}
                  </Link>
                ))}
              </div>
            )}

            {/* Headline */}
            <a
              href={headline.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <h4 className="font-serif font-semibold text-forest-700 text-lg leading-snug group-hover:text-forest-500 transition-colors mb-2">
                {headline.title}
              </h4>
            </a>

            {headline.description && (
              <p className="text-sm text-stone-500 leading-relaxed mb-3 line-clamp-3">
                {headline.description}
              </p>
            )}

            <div className="flex items-center justify-between">
              <span className="text-xs text-stone-400">
                {formatRelativeDate(headline.pubDate)} · The Guardian
              </span>
              <a
                href={headline.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-ocean-500 hover:text-ocean-600 font-medium transition-colors"
              >
                Read article <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Discussion prompt */}
          <div className="mx-5 mb-5 bg-parchment-100 rounded-lg px-4 py-3 border border-parchment-200">
            <p className="text-xs font-semibold text-forest-600 uppercase tracking-widest mb-1">
              Think like a geographer
            </p>
            <p className="text-sm text-stone-600 italic">
              Which geographic concept best explains this story?
            </p>
          </div>
        </div>
      ) : (
        <div className="p-5 text-center text-stone-400 text-sm py-10">
          Unable to load headlines right now. Check back soon.
        </div>
      )}
    </div>
  );
}
