import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { concepts } from '../page';

// Full content for each concept
const conceptContent: Record<string, {
  definition: string;
  extended: string;
  examples: { place: string; detail: string }[];
  activity: { title: string; prompt: string };
  currentEvent: string;
  sdgLinks: string[];
  examTip: string;
}> = {
  place: {
    definition: 'Place refers to the unique character — physical, cultural, economic, and emotional — of a location, and the meanings people attach to it.',
    extended: 'Places are not just coordinates on a map. They are lived experiences. Two people standing in the same location may have entirely different senses of place depending on their history, culture, and emotional connection. Geographers study how places develop their character through layers of human activity and how that character changes over time.',
    examples: [
      { place: 'Venice, Italy', detail: 'Unique physical and cultural identity threatened by over-tourism and rising sea levels — a place under pressure to remain "itself."' },
      { place: 'Dharavi, Mumbai', detail: 'Often labeled a slum, but residents describe it as a community with deep place attachment, economic networks, and cultural identity.' },
      { place: 'Detroit, USA', detail: 'Industrial decline transformed place identity — from "Motor City" pride to contested urban renewal narratives.' },
    ],
    activity: {
      title: 'Sense of Place Mapping',
      prompt: 'Choose a place you know well. Create a mental map showing (1) physical features, (2) memories and emotions, (3) what makes it unique. Share with a partner — what do your maps have in common? What differs?',
    },
    currentEvent: 'Rising sea levels in Pacific island nations like Tuvalu are forcing governments to consider "digital nations" — maintaining statehood and place identity even after physical land disappears. What does place mean when the land is gone?',
    sdgLinks: ['SDG 11 — Sustainable Cities and Communities', 'SDG 13 — Climate Action'],
    examTip: 'When asked about "place," always include both objective characteristics (location, climate, economy) AND subjective ones (identity, attachment, perception). Examiners want both scales of analysis.',
  },
  process: {
    definition: 'Process describes the sequences of physical or human actions that produce change in the natural and human environment over time.',
    extended: 'Understanding geography means understanding why things are the way they are — and the answer is almost always "a process made it that way." Erosion, migration, urbanisation, glaciation, desertification: all are processes that unfold over time and space. Geographers trace these sequences to explain spatial patterns.',
    examples: [
      { place: 'River Nile Delta', detail: 'Sediment deposition processes built the delta over millennia. Dam construction has interrupted the sediment supply, triggering coastal erosion.' },
      { place: 'Amazon Basin', detail: 'Deforestation processes are altering hydrological cycles, reducing transpiration, and potentially triggering savannification feedback loops.' },
      { place: 'Bangladesh', detail: 'Tectonic uplift + monsoon rainfall + river processes combine to make Bangladesh one of the world\'s most flood-prone nations.' },
    ],
    activity: {
      title: 'Process Chain Diagram',
      prompt: 'Choose one natural process (e.g. a storm surge, a glacier advance). Draw a chain diagram showing at least 6 sequential steps. Mark the human impacts at each stage. Which step is most vulnerable to intervention?',
    },
    currentEvent: 'Permafrost thawing in Siberia and Alaska is releasing methane stored for thousands of years — a process that could accelerate climate change in a self-reinforcing feedback loop. Scientists are measuring the rate to model tipping points.',
    sdgLinks: ['SDG 13 — Climate Action', 'SDG 15 — Life on Land'],
    examTip: 'Use precise process vocabulary — "deposition," "throughflow," "infiltration," "congestion pricing." Vague answers lose marks. Always sequence your explanation: "first... then... as a result..."',
  },
  power: {
    definition: 'Power is the ability of individuals, groups, institutions, or states to control, influence, or shape geographic spaces, resources, and outcomes.',
    extended: 'Power operates at every geographic scale — from who controls a neighborhood to which countries dominate global trade. Power shapes who benefits from a place and who is excluded. In IB Geography, power appears in discussions of colonial legacies, TNCs, government policy, gentrification, and geopolitics.',
    examples: [
      { place: 'Masdar City, UAE', detail: 'A government-funded "smart city" project — state power shaping an entirely new urban landscape and projecting a vision of sustainable development.' },
      { place: 'Amazon vs. Local Retailers', detail: 'Corporate power reshapes retail geographies globally — warehouse locations, delivery routes, urban commercial voids.' },
      { place: 'South China Sea', detail: 'Territorial disputes show how states use military, legal, and economic power to assert control over maritime space and resources.' },
    ],
    activity: {
      title: 'Power Mapping',
      prompt: 'Take a local issue (e.g., a new development, a road, a park). Map the stakeholders. For each, assess: How much power do they have? What kind of power (economic, political, social)? Who is excluded from decision-making?',
    },
    currentEvent: 'The "Scramble for Critical Minerals" — lithium, cobalt, rare earths — is reshaping global power geographies as nations compete to control the resources needed for the clean energy transition.',
    sdgLinks: ['SDG 10 — Reduced Inequalities', 'SDG 16 — Peace, Justice, Strong Institutions'],
    examTip: 'Power is about who decides and who benefits. Always identify the specific actor (TNC, state, NGO, community) and the scale at which their power operates. Avoid vague phrases like "the government decided."',
  },
  possibility: {
    definition: 'Possibility refers to the range of potential futures available to places and people, and the role of human agency in shaping those trajectories.',
    extended: 'Possibility is the most optimistic — and most contested — geographic concept. It asks: given constraints of environment, history, and power, what futures are actually achievable? It also asks who gets to imagine and build those futures. Geography is not destiny.',
    examples: [
      { place: 'Rwanda', detail: 'Post-genocide reconstruction as a case study in possibility — deliberate policy choices transformed a devastated country into one of Africa\'s fastest-growing economies.' },
      { place: 'Medellín, Colombia', detail: 'Once the world\'s most dangerous city, Medellín used urban cable cars, libraries, and design to create new possibilities for marginalized communities.' },
      { place: 'Costa Rica', detail: 'Abolished its military in 1948 and redirected spending to education and environment — a deliberate choice that opened new development pathways.' },
    ],
    activity: {
      title: 'Futures Scenario Planning',
      prompt: 'Choose a place facing significant challenges. Write three scenarios: (1) business as usual, (2) worst case, (3) best case. What specific decisions or interventions would be needed to achieve the best-case scenario?',
    },
    currentEvent: 'Small island states at COP summits are arguing for the possibility of climate justice — legal frameworks that hold major emitters accountable and fund adaptation. This is a geographic argument about who gets to shape the future.',
    sdgLinks: ['SDG 17 — Partnerships for the Goals', 'SDG 1 — No Poverty'],
    examTip: '"Possibility" questions often pair well with "evaluate" commands. Show awareness of constraints (what limits possibility) and enabling factors (what opens it up). Avoid naive optimism without evidence.',
  },
  scale: {
    definition: 'Scale refers to the spatial or temporal level at which a geographic phenomenon is observed, analyzed, or experienced — and how the choice of scale changes what we see.',
    extended: 'Scale is not just about size — it is about the right level of analysis for the right question. Climate change is a global process but its impacts are intensely local. A factory closure is a local event but reflects global trade patterns. Great geography moves fluently between scales, showing how they connect.',
    examples: [
      { place: 'The Sahel Region', detail: 'Desertification looks different at global scale (climate model) vs. regional (rainfall variability) vs. local (overgrazing, soil compaction). Each scale reveals different causes and solutions.' },
      { place: 'COVID-19 Pandemic', detail: 'A global health event with wildly different local geographic outcomes based on population density, healthcare infrastructure, and governance.' },
      { place: 'Gentrification in London', detail: 'At neighborhood scale: displacement of residents. At city scale: investment and regeneration. At global scale: financialization of housing.' },
    ],
    activity: {
      title: 'Scale Analysis Exercise',
      prompt: 'Choose a current news story about a geographic issue. Analyze it at three scales: local, national, global. How does your explanation change at each scale? Which scale is most useful for understanding the cause? The solution?',
    },
    currentEvent: 'The conflict in Gaza illustrates the challenge of scale in geographic analysis — neighborhood destruction, regional instability, and global political responses are all happening simultaneously and cannot be understood in isolation.',
    sdgLinks: ['SDG 11 — Sustainable Cities', 'SDG 13 — Climate Action'],
    examTip: 'Explicitly signal scale shifts in your writing: "At the local scale... however, at the global scale...". Examiners reward students who demonstrate multi-scale thinking. A one-scale answer rarely earns full marks.',
  },
  'spatial-interaction': {
    definition: 'Spatial interaction describes the movement of people, goods, capital, ideas, and information between places, and the factors that encourage or constrain those flows.',
    extended: 'We live in a world of flows. Migration, trade, disease, culture, capital — all move across geographic space. Spatial interaction theory (Ravenstein, gravity model, Tobler\'s law) helps geographers model and predict these movements. Technology has transformed spatial interaction but not eliminated the importance of distance.',
    examples: [
      { place: 'Southeast Asian Labor Migration', detail: 'Millions of workers from the Philippines, Indonesia, and Bangladesh flow to Gulf states and East Asia — driven by wage differentials and sustained by remittance networks.' },
      { place: 'Rotterdam Port', detail: 'Europe\'s largest port is a spatial interaction hub — where global supply chains concentrate, interact, and redistribute across the continent.' },
      { place: 'Internet Data Flows', detail: 'Undersea cable networks concentrate data flows between major cities, reflecting and reinforcing existing economic geographies of power.' },
    ],
    activity: {
      title: 'Flow Mapping',
      prompt: 'Choose a commodity (coffee, smartphones, wheat). Trace its movement from production to consumption. Map the flows, identify the key nodes, and explain what makes each connection in the chain possible — or fragile.',
    },
    currentEvent: 'The Suez Canal blockage in 2021 briefly disrupted global spatial interactions and revealed just how concentrated and fragile modern supply chain geographies are. Geographers studied it as a natural experiment in spatial interaction disruption.',
    sdgLinks: ['SDG 8 — Decent Work and Economic Growth', 'SDG 10 — Reduced Inequalities'],
    examTip: 'Always pair spatial interaction with a cause: why do these flows exist? Economic (wages, resources), social (family networks, diaspora), political (trade agreements, visa policies), or environmental (climate, natural resources) factors all shape flows.',
  },
};

export async function generateStaticParams() {
  return concepts.map(c => ({ concept: c.slug }));
}

export async function generateMetadata({ params }: { params: { concept: string } }): Promise<Metadata> {
  const concept = concepts.find(c => c.slug === params.concept);
  return { title: concept ? `${concept.label} — Geographic Concept` : 'Concept' };
}

export default function ConceptPage({ params }: { params: { concept: string } }) {
  const concept = concepts.find(c => c.slug === params.concept);
  const content = conceptContent[params.concept];

  if (!concept || !content) notFound();

  const { label, tagline, color, border, text } = concept;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <div className="text-sm text-stone-400 mb-6">
        <Link href="/concepts" className="hover:text-forest-600">Concepts</Link>
        <span className="mx-2">›</span>
        <span className={text}>{label}</span>
      </div>

      {/* Header */}
      <div className={`bg-white rounded-xl shadow-sm overflow-hidden mb-8`}>
        <div className={`${color} px-8 py-8`}>
          <h1 className="text-white font-serif font-bold text-5xl mb-2">{label}</h1>
          <p className="text-white/80 text-lg">{tagline}</p>
        </div>
        <div className="px-8 py-6">
          <p className="text-stone-700 leading-relaxed">{content.definition}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">

          {/* Extended explanation */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-forest-700 mb-3">Going Deeper</h2>
            <p className="text-stone-600 leading-relaxed">{content.extended}</p>
          </section>

          {/* Real World Examples */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-forest-700 mb-4">Real World Examples</h2>
            <div className="space-y-4">
              {content.examples.map(({ place, detail }) => (
                <div key={place} className={`border-l-4 ${border} pl-4`}>
                  <p className="font-semibold text-forest-700 text-sm mb-1">{place}</p>
                  <p className="text-sm text-stone-600 leading-relaxed">{detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Current Event */}
          <section className="bg-parchment-100 rounded-xl p-6 border border-parchment-200">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">Current Event Connection</p>
            <p className="text-stone-700 leading-relaxed">{content.currentEvent}</p>
          </section>

          {/* Practice Activity */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-forest-700 mb-2">Practice Activity</h2>
            <p className="text-sm font-semibold text-forest-600 mb-2">{content.activity.title}</p>
            <p className="text-stone-600 text-sm leading-relaxed">{content.activity.prompt}</p>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Essential Questions */}
          <div className="bg-white rounded-xl shadow-sm p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">Essential Questions</p>
            <ul className="space-y-2">
              {concept.questions.map(q => (
                <li key={q} className={`text-sm ${text} italic leading-snug`}>{q}</li>
              ))}
            </ul>
          </div>

          {/* Exam Tip */}
          <div className={`rounded-xl p-5 border-2 ${border}`}>
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">Exam Tip</p>
            <p className="text-sm text-stone-700 leading-relaxed">{content.examTip}</p>
          </div>

          {/* SDG Links */}
          <div className="bg-white rounded-xl shadow-sm p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">SDG Connections</p>
            <ul className="space-y-1.5">
              {content.sdgLinks.map(sdg => (
                <li key={sdg} className="text-sm text-stone-600 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-forest-400 flex-shrink-0" />
                  {sdg}
                </li>
              ))}
            </ul>
          </div>

          {/* Other concepts */}
          <div className="bg-white rounded-xl shadow-sm p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">Other Concepts</p>
            <ul className="space-y-1">
              {concepts
                .filter(c => c.slug !== params.concept)
                .map(c => (
                  <li key={c.slug}>
                    <Link
                      href={`/concepts/${c.slug}`}
                      className={`text-sm font-medium ${c.text} hover:underline`}
                    >
                      {c.label} →
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
