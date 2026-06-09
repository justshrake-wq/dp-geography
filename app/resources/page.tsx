import type { Metadata } from 'next';
import { ExternalLink } from 'lucide-react';

export const metadata: Metadata = { title: 'Resources' };

const resourceGroups = [
  {
    label: 'Data Sources',
    color: 'bg-forest-600',
    resources: [
      { name: 'Gapminder', url: 'https://www.gapminder.org', desc: 'Interactive data visualizations on global development, population, and health. Essential for IA data and case study statistics.' },
      { name: 'World Bank Open Data', url: 'https://data.worldbank.org', desc: 'Comprehensive development indicators for every country. Downloadable datasets for IA and internal assessment.' },
      { name: 'UN Data', url: 'https://data.un.org', desc: 'Official UN statistics across all SDGs, population, trade, and environment.' },
      { name: 'Our World in Data', url: 'https://ourworldindata.org', desc: 'Research and visualizations on global change. Excellent for current event connections and SDG discussions.' },
      { name: 'CIA World Factbook', url: 'https://www.cia.gov/the-world-factbook', desc: 'Country-level geographic, political, and economic profiles. Reliable baseline statistics for case studies.' },
    ],
  },
  {
    label: 'Mapping Tools',
    color: 'bg-ocean-500',
    resources: [
      { name: 'Google Earth', url: 'https://earth.google.com', desc: 'Satellite imagery, 3D terrain, and historical imagery. Invaluable for fieldwork planning and case study mapping.' },
      { name: 'ArcGIS Online', url: 'https://www.arcgis.com', desc: 'Professional GIS platform. Free tier available. Create choropleth maps, spatial analyses, and story maps for your IA.' },
      { name: 'Google My Maps', url: 'https://www.google.com/maps/d', desc: 'Simple, free tool for creating custom maps. Great for basic IA mapping and fieldwork location maps.' },
      { name: 'Worldmapper', url: 'https://worldmapper.org', desc: 'Cartograms — maps where country size represents data (population, wealth, etc.). Excellent for visual analysis.' },
    ],
  },
  {
    label: 'Research & News',
    color: 'bg-earth-500',
    resources: [
      { name: 'BBC News — World', url: 'https://www.bbc.com/news/world', desc: 'Reliable international news for current event connections and "Headline of the Week" discussions.' },
      { name: 'The Guardian — Environment', url: 'https://www.theguardian.com/environment', desc: 'In-depth environmental journalism. Good for climate case studies and sustainability discussions.' },
      { name: 'NASA Earth Observatory', url: 'https://earthobservatory.nasa.gov', desc: 'Satellite images and articles on Earth systems. Excellent for physical geography and climate change.' },
      { name: 'Population Reference Bureau', url: 'https://www.prb.org', desc: 'Up-to-date population data and analysis. Essential for the Populations in Transition unit.' },
    ],
  },
  {
    label: 'Research Skills',
    color: 'bg-forest-400',
    resources: [
      { name: 'Google Scholar', url: 'https://scholar.google.com', desc: 'Academic search engine. Use for IA geographic context and background reading.' },
      { name: 'IB Geography Subject Guide', url: '#', desc: 'Official IB syllabus — the definitive guide to what you need to know. Available through your school\'s IB resources.' },
      { name: 'Cite This For Me', url: 'https://www.citethisforme.com', desc: 'Free citation generator. Use for IA bibliographies — geography IAs require proper referencing.' },
    ],
  },
];

export default function Resources() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-forest-700 mb-2">Resources</h1>
        <p className="text-stone-500 max-w-2xl">
          Curated data sources, mapping tools, and research resources for DP Geography. Every link is here because it directly supports coursework, IA investigations, or exam preparation.
        </p>
      </div>

      <div className="space-y-8">
        {resourceGroups.map(({ label, color, resources }) => (
          <section key={label}>
            <div className="flex items-center gap-3 mb-4">
              <div className={`h-1 w-8 rounded-full ${color}`} />
              <h2 className="font-serif text-2xl text-forest-700">{label}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {resources.map(({ name, url, desc }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-xl shadow-sm p-5 card-hover group flex gap-4"
                >
                  <div className={`w-1 rounded-full ${color} flex-shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                      <p className="font-semibold text-forest-700 text-sm group-hover:underline">{name}</p>
                      <ExternalLink className="w-3 h-3 text-stone-300" />
                    </div>
                    <p className="text-xs text-stone-500 leading-relaxed">{desc}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
