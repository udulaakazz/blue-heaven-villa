import { ahangamaPhotos } from './galleryPhotos';

const { src, alt, width, height } = ahangamaPhotos.coast;

export const ahangamaStories = [
  {
    slug: 'a-day-inland-from-ahangama',
    title: 'A day inland from Ahangama',
    seoTitle: 'Koggala Lagoon & Handunugoda Tea Estate Day Trip',
    summary: 'Spend a morning by the mangroves of Koggala Lagoon, then head inland to the tea gardens at Handunugoda.',
    message: 'Could you recommend a route, boat trip and tea estate visit for a morning inland from Ahangama?',
    image: {
      src: '/images/ahangama/koggala.webp',
      alt: 'Wooden boats on a palm-shaded bank of Koggala Lagoon',
      width: 920,
      height: 690,
    },
    credit: {
      photographer: 'Richtr Jan',
      source: 'https://commons.wikimedia.org/wiki/File:Lake_Koggala.jpg',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      edits: 'Resized and cropped',
    },
    sections: [
      {
        heading: 'Start at Koggala Lagoon',
        copy: 'Head to the lagoon first and take some time on the shore. The mangroves and small islands give this stretch of the south coast a quieter feel. If you’d like to see it from the water, ask a boat operator which parts of the lagoon their trip covers.',
        link: { label: 'Find Koggala Lagoon on the map', href: 'https://www.google.com/maps/search/?api=1&query=Koggala+Lagoon%2C+Sri+Lanka' },
      },
      {
        heading: 'Make time for tea',
        copy: 'Continue inland to Handunugoda Tea Estate, known for its white tea. A visit lets you see where the tea grows and learn how it gets from the garden to the cup. Check the estate’s tour details before heading out.',
        link: { label: 'Visit the tea estate’s website', href: 'https://hermanteas.com/' },
      },
      {
        heading: 'Return to Ahangama for lunch',
        copy: 'Leave the afternoon open. Back in town, stop for lunch and decide whether to spend the rest of the day on the coast or back at the villa.',
        link: { label: 'Find places to eat in Ahangama', href: 'https://www.google.com/maps/search/?api=1&query=Restaurants+in+Ahangama' },
      },
    ],
  },
  {
    slug: 'a-morning-at-kabalana-beach',
    title: 'A morning at Kabalana Beach',
    seoTitle: 'Kabalana Beach, Ahangama: Surf & Cafés',
    summary: 'Watch the surfers at The Rock, take a walk along the sand, and make time for breakfast in Ahangama.',
    message: 'Could you recommend when to visit Kabalana Beach and where to go for breakfast afterwards?',
    listingImage: { src, alt, width, height },
    image: {
      src: '/images/ahangama/ahangama-coast.webp',
      alt: 'Turquoise water and a palm-lined shore on the Ahangama coast',
      width: 1120,
      height: 840,
    },
    credit: {
      photographer: 'Kaushiru90',
      source: 'https://commons.wikimedia.org/wiki/File:Ahangama_Beach.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      edits: 'Resized',
    },
    sections: [
      {
        heading: 'Start on the sand',
        copy: 'Kabalana is a good place to begin a morning in Ahangama. Walk the sandy stretch at your own pace and look out towards The Rock, the offshore reef break where surfers wait for sets.',
        link: { label: 'Find Kabalana Beach on the map', href: 'https://www.google.com/maps/search/?api=1&query=Kabalana+Beach%2C+Ahangama' },
      },
      {
        heading: 'Watch the waves or book a lesson',
        copy: 'You can watch the lineup from the beach. If you’d like to try surfing, ask a local school what the beach break is doing that day and where they’re running lessons.',
        link: { label: 'Find surf schools near Kabalana', href: 'https://www.google.com/maps/search/?api=1&query=Surf+schools+near+Kabalana+Beach' },
      },
      {
        heading: 'Make breakfast your next stop',
        copy: 'Head back towards town for a coffee and breakfast. It’s an easy way to leave some room in the morning for a longer beach walk or a second look at the surf.',
        link: { label: 'Find cafés in Ahangama', href: 'https://www.google.com/maps/search/?api=1&query=Cafes+in+Ahangama' },
      },
    ],
  },
  {
    slug: 'stilt-fishing-in-ahangama',
    title: 'Stilt fishing on the south coast',
    seoTitle: 'Stilt Fishing in Ahangama & Koggala',
    summary: 'The wooden poles between Kathaluwa and Ahangama tell the story of a way of fishing adapted to the shallow reefs.',
    message: 'Where would you recommend learning more about traditional stilt fishing around Ahangama and Koggala?',
    image: {
      src: '/images/ahangama/guide/stilt-fishing.webp',
      alt: 'Three people sit on fishing stilts in the shallows at Koggala at sunset',
      width: 1200,
      height: 800,
    },
    credit: {
      photographer: 'Travel King Sri Lanka',
      source: 'https://travelkingsrilanka.com/en/srilanka-vs-travel-blogs/what-is-ceylon-people-food-history',
      edits: 'Resized',
    },
    sections: [
      {
        heading: 'A seat above the reef',
        copy: 'A stilt fisherman sits on a short crossbar tied to a pole set into the reef. From there, he lowers a line and hook into the shallows. A Bay of Bengal Programme study documented fishing sites in Kathaluwa, Ahangama and Goviyapana, often named for the rocks or stretches of reef the fishers worked.',
        link: { label: 'Read the field study on stilt fishing', href: 'https://www.fao.org/docrep/pdf/007/ad899e/AD899E08.pdf' },
      },
      {
        heading: 'Stop along the coast',
        copy: 'Look for the poles along the coast road towards Koggala. Some people now offer demonstrations for visitors. If you’d like to watch or take a picture, ask first and agree on any fee before you start.',
        link: { label: 'Find the Koggala stilt-fishing area', href: 'https://www.google.com/maps/search/?api=1&query=Koggala+stilt+fishermen%2C+Sri+Lanka' },
      },
      {
        heading: 'See the tools up close',
        copy: 'Continue to the Martin Wickramasinghe Folk Museum to see how fishing fitted into everyday life in southern Sri Lanka. Fishing tools sit alongside objects used in farming, pottery and other trades, on the grounds of the author’s childhood home.',
        link: { label: 'Explore the folk museum’s collection', href: 'https://www.martinwickramasinghe.com/museum.html' },
      },
    ],
  },
] as const;
