interface SourceLink {
  label: string;
  href: string;
}

interface GuidePhoto {
  src: string;
  alt: string;
}

interface Experience {
  id: string;
  title: string;
  description: string;
  image: GuidePhoto;
  places: SourceLink[];
  message: string;
}

interface DayTrip {
  name: string;
  direction: 'West of Ahangama' | 'East of Ahangama';
  description: string;
  image: GuidePhoto;
  mapQuery: string;
  message: string;
}

interface LocalEvent {
  label: string;
  date?: string;
  title: string;
  description: string;
  source: SourceLink;
  message: string;
}

export const ahangamaGuideLinks = [
  { id: 'about', label: 'About Ahangama' },
  { id: 'things-to-do', label: 'Things to do' },
  { id: 'nearby', label: 'Places nearby' },
  { id: 'events', label: 'Events' },
  { id: 'stories', label: 'Local stories' },
] as const;

export const generalAhangamaMessage = 'I’m planning time in Ahangama. What would you recommend for a first visit?';

export function mapSearch(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${query}, Sri Lanka`)}`;
}

export const ahangamaExperiences: Experience[] = [
  {
    id: 'beaches',
    title: 'Beaches & surf',
    description: 'Walk Kabalana’s open stretch of sand and watch experienced surfers at The Rock. For a first lesson, ask a local instructor about Kabalana’s beach break or the sandy bay at Weligama. Midigama has reef breaks for more experienced surfers.',
    image: { src: '/images/ahangama/guide/kabalana-surf.webp', alt: 'A surfer riding a wave at The Rock off Kabalana Beach' },
    places: [
      { label: 'Kabalana Beach', href: mapSearch('Kabalana Beach, Ahangama') },
      { label: 'Midigama', href: mapSearch('Midigama Beach') },
    ],
    message: 'Which beach would you recommend for a morning by the sea, and where should we book a surf lesson for our level?',
  },
  {
    id: 'shopping-dining',
    title: 'Shopping & dining',
    description: 'Start with egg hoppers and coconut sambol at a local breakfast shop. Try Ceylon Sliders for lunch by the water, or head to The Kip for a garden-table brunch and a browse through its small shop of artisan goods.',
    image: { src: '/images/ahangama/guide/the-kip-dining.webp', alt: 'A server brings lunch to diners in The Kip’s garden' },
    places: [
      { label: 'The Kip', href: 'https://www.thekipsrilanka.com/' },
      { label: 'Ceylon Sliders', href: 'https://www.ceylonsliders.com/' },
    ],
    message: 'Where would you recommend for Sri Lankan food, coffee and independent shops in Ahangama?',
  },
  {
    id: 'outdoor-adventures',
    title: 'Outdoor adventures',
    description: 'Take a guided kayak or boat trip through Koggala Lagoon’s mangrove channels. Spend the rest of the morning inland at Handunugoda, a working low-country estate known for its white tea.',
    image: { src: '/images/ahangama/guide/koggala-mangroves.webp', alt: 'A small boat passing beneath mangroves on Koggala Lagoon' },
    places: [
      { label: 'Koggala Lagoon', href: 'https://www.koggalalakeexperience.com/index.html' },
      { label: 'Handunugoda Tea Estate', href: 'https://hermanteas.com/' },
    ],
    message: 'Could you recommend a Koggala Lagoon boat trip or kayak guide and the best time to visit Handunugoda Tea Estate?',
  },
  {
    id: 'cultural-landmarks',
    title: 'Cultural landmarks',
    description: 'See the painted walls at Kathaluwa Purvarama, a Buddhist temple near Koggala. Then visit Martin Wickramasinghe’s childhood home and the folk museum, with exhibits on fishing, pottery and everyday life in southern Sri Lanka.',
    image: { src: '/images/ahangama/guide/koggala-museum.webp', alt: 'The Martin Wickramasinghe Folk Museum in Koggala' },
    places: [
      { label: 'Kathaluwa Purvarama', href: mapSearch('Kathaluwa Purwarama Maha Vihara') },
      { label: 'Folk museum', href: 'https://www.martinwickramasinghe.com/museum.html' },
    ],
    message: 'How would you plan a visit to the Kathaluwa temple and the Martin Wickramasinghe Folk Museum from the villa?',
  },
  {
    id: 'nightlife',
    title: 'Nightlife & entertainment',
    description: 'Catch the sunset from KAI’s rooftop, then stay for acoustic music on a live night. For a later evening, look up the DJ sets and arts programme at TRAX, near Welhengoda Junction.',
    image: { src: '/images/ahangama/guide/kai-ahangama.webp', alt: 'Oceanfront tables framed by an arch at KAI Ahangama' },
    places: [
      { label: 'KAI Ahangama', href: 'https://discoverkai.com/properties/kai-ahangama/' },
      { label: 'TRAX', href: 'https://ra.co/clubs/216795' },
    ],
    message: 'What would you recommend for sunset drinks, live music or a late night out in Ahangama during our stay?',
  },
  {
    id: 'wellness',
    title: 'Wellness & spas',
    description: 'Drop into a yoga class at The Nuga House, whose shala was built around a nuga tree in Kabalana. After a few days of surf, book a massage at The Hotel’s spa by the ocean.',
    image: { src: '/images/ahangama/guide/nuga-yoga.webp', alt: 'A group yoga class at The Nuga House in Kabalana' },
    places: [
      { label: 'The Nuga House', href: 'https://www.thenugahouse.com/yoga' },
      { label: 'The Hotel spa', href: 'https://www.thehotel-sl.com/pages/spa' },
    ],
    message: 'Could you recommend a drop-in yoga class and a good place for a massage or spa treatment near the villa?',
  },
];

export const nearbyAhangamaTrips: DayTrip[] = [
  {
    name: 'Koggala',
    direction: 'West of Ahangama',
    description: 'Pair a morning on the lagoon with a visit to the folk museum and the writer’s ancestral home.',
    image: { src: '/images/ahangama/koggala.webp', alt: 'Wooden boats moored on a shady bank of Koggala Lagoon' },
    mapQuery: 'Koggala Lake',
    message: 'Which lagoon trip and cultural stops would you recommend for half a day in Koggala?',
  },
  {
    name: 'Thalpe',
    direction: 'West of Ahangama',
    description: 'Visit the rectangular rock pools when the tide is low and the sea is settled. The exposed reef can be slippery.',
    image: { src: '/images/ahangama/guide/thalpe-beach.webp', alt: 'A line of rectangular rock pools at Thalpe Beach' },
    mapQuery: 'Thalpe Rock Pools',
    message: 'When would you go to the Thalpe rock pools, and where would you stop along the way?',
  },
  {
    name: 'Unawatuna',
    direction: 'West of Ahangama',
    description: 'Have lunch along the curved bay, then visit the white Japanese Peace Pagoda on the wooded headland above Jungle Beach.',
    image: { src: '/images/ahangama/guide/unawatuna-bay.webp', alt: 'Aerial view of the sandy crescent of Unawatuna Bay' },
    mapQuery: 'Unawatuna Beach',
    message: 'Which beaches, lunch spots and viewpoints would you recommend for a day in Unawatuna?',
  },
  {
    name: 'Galle Fort',
    direction: 'West of Ahangama',
    description: 'Walk the ramparts to the lighthouse and leave time for the courtyards, galleries and shops inside the UNESCO-listed old town.',
    image: { src: '/images/ahangama/galle.webp', alt: 'The white lighthouse above the ramparts of Galle Fort' },
    mapQuery: 'Galle Fort Lighthouse',
    message: 'How would you spend an afternoon in Galle Fort, and where would you stay for dinner?',
  },
  {
    name: 'Weligama',
    direction: 'East of Ahangama',
    description: 'Take a beginner surf lesson on the sandy beach break and watch the fishing boats on the other side of the bay.',
    image: { src: '/images/ahangama/guide/weligama-bay.webp', alt: 'Weligama Bay and its shoreline seen from above' },
    mapQuery: 'Weligama Beach',
    message: 'Which surf school and lunch stop would you recommend around Weligama Bay?',
  },
  {
    name: 'Mirissa',
    direction: 'East of Ahangama',
    description: 'Walk up to Coconut Tree Hill, have seafood by the beach, or set out on a seasonal whale-watching trip when the sea allows.',
    image: { src: '/images/ahangama/guide/mirissa-palms.webp', alt: 'Coconut palms on the rocky headland at Coconut Tree Hill, Mirissa' },
    mapQuery: 'Coconut Tree Hill, Mirissa',
    message: 'What would you recommend for a day in Mirissa, including Coconut Tree Hill and responsible whale watching if conditions allow?',
  },
];

export const ahangamaEvents: LocalEvent[] = [
  {
    label: '31 December 2026 · 7 pm',
    date: '2026-12-31T19:00:00+05:30',
    title: 'New Year’s Eve at KAI',
    description: 'A ticketed New Year’s Eve party on KAI’s oceanfront rooftop.',
    source: { label: 'Organizer’s event page', href: 'https://discoverkai.com/events/kai-ahangama-nye-2026/' },
    message: 'What would you recommend for New Year’s Eve in Ahangama, and is KAI a good fit for our group?',
  },
  {
    label: 'Recurring · Check the venue',
    title: 'Acoustic evenings at KAI',
    description: 'The oceanfront rooftop lists regular acoustic sessions towards sunset. Check its current schedule before you go.',
    source: { label: 'KAI’s music schedule', href: 'https://discoverkai.com/properties/kai-ahangama/' },
    message: 'Which acoustic sessions or other live music nights would you recommend in Ahangama for our dates?',
  },
  {
    label: 'Past event · 7–8 February 2026',
    date: '2026-02-07',
    title: 'Cove Surf Jam',
    description: 'Soul & Surf brought local and visiting surfers together for two days of playful heats that rewarded creativity on the wave.',
    source: { label: 'Read the organizer’s recap', href: 'https://www.soulandsurf.com/journal/soul-surf-cove-surf-jam-2026-a-reflection/' },
    message: 'I read about the Cove Surf Jam. Are there any surf gatherings or community events you’d recommend during our stay?',
  },
  {
    label: 'Past event · 29 August 2025',
    date: '2025-08-29',
    title: 'Rafiki & Paloma at TRAX',
    description: 'A house and techno night at the Welhengoda venue brought Rafiki and Paloma Monnappa to Ahangama.',
    source: { label: 'Original event listing', href: 'https://ra.co/events/2243596' },
    message: 'I read about the Rafiki and Paloma night at TRAX. Are there any similar DJ sets coming up while we’re in Ahangama?',
  },
];

export const ahangamaPhotoSources: SourceLink[] = [
  { label: 'Ahangama coast · Secret Spot Villa', href: 'https://www.secretspotvilla.com/about' },
  { label: 'Kabalana Beach · Feel Free Travel', href: 'https://feelfreetravel.com/blog/sri-lanka/beaches-in-unawatuna/' },
  { label: 'The Rock · Stormrider Surf Guides', href: 'https://www.stormrider.surf/break/the-rock-kabalana' },
  { label: 'The Kip café · The Kip', href: 'https://www.thekipsrilanka.com/cafe' },
  { label: 'Koggala mangroves · Sunset Cove', href: 'https://sunsetcoveahangama.com/experiences.php' },
  { label: 'Folk museum · Martin Wickramasinghe Trust', href: 'https://www.martinwickramasinghe.com/museum.html' },
  { label: 'KAI rooftop · KAI Ahangama', href: 'https://discoverkai.com/properties/kai-ahangama/' },
  { label: 'Yoga shala · The Nuga House', href: 'https://www.thenugahouse.com/yoga' },
  { label: 'Thalpe rock pools · Ceybook', href: 'https://ceybook.com/blog?s=thalpe-beach-a-serene-escape-on-sri-lanka-s-southern-coast' },
  { label: 'Unawatuna Bay · Mike’s Road Trip', href: 'https://mikesroadtrip.com/unawatuna-sri-lanka/' },
  { label: 'Weligama Bay · Daytrip', href: 'https://daytrip.com/landing/galle-to-weligama' },
  { label: 'Coconut Tree Hill · Holidify', href: 'https://www.holidify.com/places/mirissa/coconut-tree-hill-sightseeing-1265302.html' },
  { label: 'Galle Fort · Samal Nadeeshan, CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:Lighthouse_Galle,_Sri_Lanka.jpg' },
  { label: 'Koggala Lagoon · Richtr Jan, CC BY 4.0', href: 'https://commons.wikimedia.org/wiki/File:Lake_Koggala.jpg' },
  { label: 'Stilt fishing · Travel King Sri Lanka', href: 'https://travelkingsrilanka.com/en/srilanka-vs-travel-blogs/what-is-ceylon-people-food-history' },
  { label: 'Kabalana itinerary · photo credits', href: '/ahangama/a-morning-at-kabalana-beach/' },
];
