export interface Headline {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  image: string | null;
  source: string;
  sourceLabel: string;
  concepts: string[];
}

// Guardian RSS feeds — free, no API key
const FEEDS = [
  {
    url: 'https://www.theguardian.com/environment/rss',
    label: 'Environment',
  },
  {
    url: 'https://www.theguardian.com/cities/rss',
    label: 'Cities',
  },
  {
    url: 'https://www.theguardian.com/global-development/rss',
    label: 'Global Development',
  },
];

// Keyword → geographic concept mapping
const CONCEPT_KEYWORDS: Record<string, string[]> = {
  place: [
    'identity', 'community', 'culture', 'heritage', 'belonging', 'neighborhood',
    'sense of place', 'displacement', 'gentrification', 'tourism', 'local',
  ],
  process: [
    'erosion', 'flood', 'drought', 'wildfire', 'earthquake', 'volcano', 'hurricane',
    'cyclone', 'tsunami', 'glacier', 'permafrost', 'deforestation', 'desertification',
    'melting', 'sea level', 'subsidence', 'migration flow', 'urbanis',
  ],
  power: [
    'government', 'policy', 'corporation', 'sanction', 'geopolit', 'conflict',
    'war', 'territory', 'sovereignty', 'protest', 'inequality', 'rights',
    'tycoon', 'multinational', 'lobby', 'colonialism', 'access',
  ],
  possibility: [
    'solution', 'renewable', 'solar', 'wind energy', 'sustainable', 'innovation',
    'adaptation', 'resilience', 'restoration', 'rewilding', 'green', 'future',
    'transform', 'initiative', 'plan', 'hope', 'breakthrough', 'agreement',
  ],
  scale: [
    'global', 'international', 'local', 'regional', 'national', 'cross-border',
    'transnational', 'worldwide', 'across countries', 'summit', 'treaty', 'un ',
  ],
  'spatial-interaction': [
    'trade', 'migration', 'supply chain', 'shipping', 'border', 'refugee',
    'remittance', 'flow', 'movement', 'network', 'connect', 'import', 'export',
    'diaspora', 'transit', 'corridor',
  ],
};

function tagConcepts(title: string, description: string): string[] {
  const text = `${title} ${description}`.toLowerCase();
  const matched: string[] = [];
  for (const [concept, keywords] of Object.entries(CONCEPT_KEYWORDS)) {
    if (keywords.some(kw => text.includes(kw))) {
      matched.push(concept);
    }
  }
  return matched.slice(0, 3); // cap at 3 concepts per story
}

// Minimal RSS XML parser — handles CDATA and plain text
function extractTag(xml: string, tag: string): string {
  const cdata = new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`, 'i').exec(xml);
  if (cdata) return cdata[1].trim();
  const plain = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i').exec(xml);
  if (plain) return plain[1].replace(/<[^>]+>/g, '').trim();
  return '';
}

function extractImage(itemXml: string): string | null {
  // Try media:content / media:thumbnail first
  const media = /media:(?:content|thumbnail)[^>]+url="([^"]+)"/.exec(itemXml);
  if (media) return media[1];
  // Try enclosure
  const enc = /<enclosure[^>]+url="([^"]+)"/.exec(itemXml);
  if (enc) return enc[1];
  // Try og:image in description HTML
  const og = /src="(https:\/\/[^"]+(?:jpg|jpeg|png|webp)[^"]*)"/i.exec(itemXml);
  if (og) return og[1];
  return null;
}

function parseItems(xml: string, sourceLabel: string): Headline[] {
  const items: Headline[] = [];
  const itemBlocks = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)];

  for (const block of itemBlocks) {
    const raw = block[1];
    const title = extractTag(raw, 'title');
    const link = extractTag(raw, 'link') || (/\bhttps:\/\/[^\s<"]+guardian[^\s<"]+/.exec(raw)?.[0] ?? '');
    const description = extractTag(raw, 'description').replace(/<[^>]+>/g, '').slice(0, 200);
    const pubDate = extractTag(raw, 'pubDate');
    const image = extractImage(raw);

    if (!title || !link) continue;

    items.push({
      title,
      link,
      description,
      pubDate,
      image,
      source: 'The Guardian',
      sourceLabel,
      concepts: tagConcepts(title, description),
    });
  }

  return items;
}

async function fetchFeed(url: string, label: string): Promise<Headline[]> {
  try {
    const res = await fetch(url, {
      next: { revalidate: 3600 }, // refetch every hour
      headers: { 'User-Agent': 'DP-Geography-Site/1.0' },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    return parseItems(xml, label);
  } catch {
    return [];
  }
}

export async function fetchGeographyHeadlines(limit = 20): Promise<Headline[]> {
  const results = await Promise.all(FEEDS.map(f => fetchFeed(f.url, f.label)));
  const all = results.flat();

  // Deduplicate by link
  const seen = new Set<string>();
  const unique = all.filter(h => {
    if (seen.has(h.link)) return false;
    seen.add(h.link);
    return true;
  });

  // Sort newest first
  unique.sort((a, b) => {
    const da = a.pubDate ? new Date(a.pubDate).getTime() : 0;
    const db = b.pubDate ? new Date(b.pubDate).getTime() : 0;
    return db - da;
  });

  return unique.slice(0, limit);
}

export async function fetchFeaturedHeadline(): Promise<Headline | null> {
  const headlines = await fetchGeographyHeadlines(5);
  // Prefer stories with images for the featured slot
  return headlines.find(h => h.image) ?? headlines[0] ?? null;
}

export function formatRelativeDate(pubDate: string): string {
  if (!pubDate) return '';
  const date = new Date(pubDate);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffHours < 1) return 'Just now';
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}
