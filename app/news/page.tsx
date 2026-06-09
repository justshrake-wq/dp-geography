import type { Metadata } from 'next';
import { fetchGeographyHeadlines, formatRelativeDate, type Headline } from '@/lib/headlines';
import Link from 'next/link';
import { ExternalLink, Newspaper } from 'lucide-react';

export const metadata: Metadata = { title: 'Geography in the News' };
export const revalidate = 3600; // rebuild this page every hour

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

const sourceLabelColors: Record<string, string> = {
  Environment: 'bg-forest-100 text-forest-700',
  Cities: 'bg-ocean-100 text-ocean-500',
  'Global Development': 'bg-earth-300/30 text-earth-500',
};

function HeadlineCard({ headline, featured = false }: { headline: Headline; featured?: boolean }) {
  return (
    <div className={`bg-white rounded-xl shadow-sm overflow-hidden card-hover ${featured ? 'ring-2 ring-earth-400' : ''}`}>
      {featured && headline.image && (
        <div className="relative h-52 overflow-hidden bg-stone-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={headline.image} alt={headline.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          {featured && (
            <span className="absolute top-3 left-3 bg-earth-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
              Featured
            </span>
          )}
        </div>
      )}
      <div className="p-4">
        {/* Source + date */}
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${sourceLabelColors[headline.sourceLabel] ?? 'bg-stone-100 text-stone-500'}`}>
            {headline.sourceLabel}
          </span>
          <span className="text-xs text-stone-400">{formatRelativeDate(headline.pubDate)}</span>
        </div>

        {/* Title */}
        <a href={headline.link} target="_blank" rel="noopener noreferrer" className="group">
          <h3 className={`font-serif font-semibold text-forest-700 leading-snug group-hover:text-forest-500 transition-colors mb-2 ${featured ? 'text-xl' : 'text-base'}`}>
            {headline.title}
          </h3>
        </a>

        {headline.description && (
          <p className="text-sm text-stone-500 leading-relaxed mb-3 line-clamp-2">
            {headline.description}
          </p>
        )}

        {/* Concept tags */}
        {headline.concepts.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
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

        <a
          href={headline.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs text-ocean-500 hover:text-ocean-600 font-medium"
        >
          Read on The Guardian <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}

export default async function NewsPage() {
  const headlines = await fetchGeographyHeadlines(30);
  const featured = headlines.find(h => h.image) ?? headlines[0];
  const rest = headlines.filter(h => h !== featured);

  // Group by source category for the filter view
  const bySource = {
    Environment: headlines.filter(h => h.sourceLabel === 'Environment'),
    Cities: headlines.filter(h => h.sourceLabel === 'Cities'),
    'Global Development': headlines.filter(h => h.sourceLabel === 'Global Development'),
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-3 mb-2">
        <Newspaper className="w-6 h-6 text-earth-500" />
        <h1 className="text-forest-700">Geography in the News</h1>
      </div>
      <p className="text-stone-500 mb-2 max-w-2xl">
        Live headlines from The Guardian — Environment, Cities, and Global Development.
        Updated every hour. Each story is tagged to geographic concepts from the course.
      </p>
      <p className="text-xs text-stone-400 mb-8">
        Source: <a href="https://www.theguardian.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-600">The Guardian</a> — used under their open RSS feed.
        Headlines link to full articles on theguardian.com.
      </p>

      {headlines.length === 0 ? (
        <div className="bg-white rounded-xl p-10 text-center text-stone-400">
          <p>Unable to load headlines right now. The Guardian RSS feed may be temporarily unavailable.</p>
          <p className="text-sm mt-2">Try refreshing in a few minutes.</p>
        </div>
      ) : (
        <>
          {/* Featured + recent grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-10">
            {featured && (
              <div className="lg:col-span-2">
                <HeadlineCard headline={featured} featured />
              </div>
            )}
            <div className="space-y-4">
              {rest.slice(0, 3).map(h => (
                <HeadlineCard key={h.link} headline={h} />
              ))}
            </div>
          </div>

          {/* All headlines by section */}
          <div className="space-y-10">
            {(Object.entries(bySource) as [string, Headline[]][]).map(([section, items]) => (
              items.length > 0 && (
                <section key={section}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`h-1 w-8 rounded-full ${
                      section === 'Environment' ? 'bg-forest-600' :
                      section === 'Cities' ? 'bg-ocean-500' : 'bg-earth-500'
                    }`} />
                    <h2 className="font-serif text-xl text-forest-700">{section}</h2>
                    <span className="text-xs text-stone-400">{items.length} stories</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {items.map(h => (
                      <HeadlineCard key={h.link} headline={h} />
                    ))}
                  </div>
                </section>
              )
            ))}
          </div>

          {/* Attribution */}
          <div className="mt-12 text-center text-xs text-stone-400">
            <p>Headlines refreshed hourly · Source: The Guardian RSS · Stories link to theguardian.com</p>
          </div>
        </>
      )}
    </div>
  );
}
