export const villaPhotos = {
  courtyard: {
    src: '/images/villa/courtyard-columns.webp',
    alt: 'The villa’s white veranda columns and potted plants seen from the courtyard',
    width: 1200,
    height: 800,
    caption: 'Courtyard & veranda',
  },
  lounge: {
    src: '/images/villa/upstairs-lounge.webp',
    alt: 'An upstairs sitting room with a sectional sofa and timber stair rail',
    width: 1720,
    height: 1147,
    caption: 'Upstairs lounge',
  },
  bedroom: {
    src: '/images/villa/four-poster-bedroom.webp',
    alt: 'A timber four-poster bed with white linens and lime-green cushions',
    width: 1200,
    height: 800,
    caption: 'Four-poster bedroom',
  },
  kitchen: {
    src: '/images/villa/glass-kitchen.webp',
    alt: 'The glass-fronted villa kitchen with dark counters and pendant lights',
    width: 1080,
    height: 720,
    caption: 'Villa kitchen',
  },
  fruit: {
    src: '/images/villa/tropical-fruit-table.webp',
    alt: 'A pineapple and small bananas beside a tray of sliced fruit',
    width: 900,
    height: 600,
    caption: 'Fresh fruit at the villa',
  },
  veranda: {
    src: '/images/villa/veranda-dining.webp',
    alt: 'A timber dining table and chairs on the tiled veranda',
    width: 1200,
    height: 800,
    caption: 'Dining on the veranda',
  },
};

export const ahangamaPhotos = {
  coast: {
    src: '/images/ahangama/palm-lined-coast.webp',
    alt: 'Long lines of surf rolling towards a palm-lined bay in Ahangama',
    width: 1400,
    height: 787,
    caption: 'Ahangama coast',
  },
  fishing: {
    src: '/images/ahangama/stilt-fishermen.webp',
    alt: 'Stilt fishermen above the shallows next to a rocky reef',
    width: 678,
    height: 452,
    caption: 'Stilt fishermen on the reef',
  },
  sunset: {
    src: '/images/ahangama/shoreline-at-sunset.webp',
    alt: 'An orange sunset reflected in the surf on the Ahangama shoreline',
    width: 640,
    height: 480,
    caption: 'Sunset on the Ahangama shore',
  },
};

export const villaGalleryPhotos = Object.values(villaPhotos);

export const footerGalleryPhotos = [
  villaPhotos.veranda,
  ahangamaPhotos.coast,
  villaPhotos.bedroom,
  ahangamaPhotos.fishing,
  villaPhotos.fruit,
  ahangamaPhotos.sunset,
];

export const galleryCategories = [
  { id: 'outdoors', label: 'Courtyard & veranda' },
  { id: 'interiors', label: 'Interiors' },
  { id: 'ahangama', label: 'Around Ahangama' },
] as const;

export type GalleryCategory = (typeof galleryCategories)[number]['id'];

type GalleryPhotoSource = {
  id: string;
  category: GalleryCategory;
  caption: string;
  alt: string;
  width?: number;
  height?: number;
};

function galleryPhoto({ id, category, caption, alt, width = 1440, height = 960 }: GalleryPhotoSource) {
  const path = `/images/gallery/${id}`;
  return { id, category, caption, alt, width, height, src: `${path}.webp`, thumbnail: `${path}-540.webp` };
}

const courtyardFeature = galleryPhoto({
  id: 'villa-courtyard', category: 'outdoors', caption: 'The villa courtyard',
  alt: 'Sunlight across a leafy courtyard framed by the villa’s white veranda columns',
  width: 1720, height: 1147,
});

const bedroomFeature = galleryPhoto({
  id: 'four-poster-bedroom', category: 'interiors', caption: 'The four-poster bedroom',
  alt: 'A timber four-poster bed with green cushions beside black-framed windows',
  width: 1720, height: 1147,
});

export const featuredGalleryPhotos = [courtyardFeature, bedroomFeature] as const;

export const galleryPagePhotos = [
  galleryPhoto({
    id: 'garden-veranda', category: 'outdoors', caption: 'Garden veranda',
    alt: 'Dining tables and white columns along a shaded veranda with strips of green lawn',
  }),
  galleryPhoto({
    id: 'upstairs-lounge', category: 'interiors', caption: 'Upstairs lounge',
    alt: 'An upstairs living area with timber seating, floor cushions and an open staircase',
  }),
  galleryPhoto({
    id: 'four-poster-room', category: 'interiors', caption: 'Four-poster room',
    alt: 'A wooden four-poster bed with white linens and orange cushions',
  }),
  galleryPhoto({
    id: 'ahangama-coast', category: 'ahangama', caption: 'Ahangama from above',
    alt: 'Lines of white surf curling towards a long, palm-lined bay',
    height: 809,
  }),
  galleryPhoto({
    id: 'glass-fronted-kitchen', category: 'interiors', caption: 'Glass-fronted kitchen',
    alt: 'Pendant lights above a dark kitchen counter seen through a wall of glass',
  }),
  galleryPhoto({
    id: 'veranda-dining', category: 'outdoors', caption: 'Dining on the veranda',
    alt: 'A timber dining table with a red and white tablecloth on the covered veranda',
  }),
  galleryPhoto({
    id: 'double-bedroom', category: 'interiors', caption: 'Double bedroom',
    alt: 'A double bed with sand-coloured linens and lit bedside lamps',
  }),
  galleryPhoto({
    id: 'villa-entrance', category: 'outdoors', caption: 'The villa entrance',
    alt: 'Potted greenery, white columns and a lavender floor cushion by the villa entrance',
  }),
  courtyardFeature,
  bedroomFeature,
  galleryPhoto({
    id: 'lounge-seating', category: 'interiors', caption: 'A corner of the lounge',
    alt: 'A low timber sectional with warm brown cushions next to a potted plant',
  }),
  galleryPhoto({
    id: 'ahangama-sunset', category: 'ahangama', caption: 'Sunset on the shore',
    alt: 'The orange sun reflecting in shallow water as waves wash across the beach',
    height: 1080,
  }),
  galleryPhoto({
    id: 'bedroom-with-artwork', category: 'interiors', caption: 'Bedroom with artwork',
    alt: 'Folded towels on a double bed below a small yellow and blue painting',
  }),
  galleryPhoto({
    id: 'veranda-seating', category: 'outdoors', caption: 'Veranda seating',
    alt: 'A green woven chair surrounded by potted plants beside a timber door',
  }),
  galleryPhoto({
    id: 'tropical-fruit', category: 'interiors', caption: 'Tropical fruit at the villa',
    alt: 'A pineapple, bananas and a tray of sliced fruit on a dark kitchen counter',
  }),
  galleryPhoto({
    id: 'stilt-fishermen', category: 'ahangama', caption: 'Stilt fishermen on the reef',
    alt: 'Fishermen perched on stilts above turquoise water in front of large coastal rocks',
  }),
  galleryPhoto({
    id: 'villa-from-the-garden', category: 'outdoors', caption: 'The villa from the garden',
    alt: 'A leafy tree and white garden wall in front of the two-storey villa',
  }),
  galleryPhoto({
    id: 'bedroom-details', category: 'interiors', caption: 'Bedroom details',
    alt: 'Two lime-green cushions propped against white pillows and a dark timber headboard',
  }),
  galleryPhoto({
    id: 'surf-at-dusk', category: 'ahangama', caption: 'Last surf of the day',
    alt: 'Surfers walking through shallow water with their boards as the sun sets behind them',
  }),
];

export type GalleryPhoto = (typeof galleryPagePhotos)[number];
