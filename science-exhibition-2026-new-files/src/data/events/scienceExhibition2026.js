// Single source of truth for the Science Exhibition 2026 page.
// The image script (scripts/optimize-images.mjs) also reads `photos` from this file,
// so adding a photo = drop the original in photos-raw/science-exhibition-2026/,
// add one entry below, and run `npm run images`.
//
// Facts we have not confirmed with the school are left as null. The page simply
// hides any field that is null, so nothing wrong is ever shown.

const BASE = '/events/science-exhibition-2026'

export const exhibition = {
  title: 'Science Exhibition 2026',
  tagline: 'Where little scientists show big ideas',
  intro:
    'Our students turned the school courtyard into a lab of ideas. From the water cycle to the human lungs, they built working models, explained them to visitors, and proudly collected their prizes. Here are the moments from the day.',
  date: null, // e.g. '9 December 2026' — confirm with the school
  venue: 'MY SCHOOL Benipatti',
  heroSlug: 'courtyard-red-carpet',
  categories: ['Exhibition Day', 'Projects', 'Winners', 'Our Students'],
  video: {
    src: `${BASE}/video/science-exhibition-2026.mp4`,
    poster: `${BASE}/video/science-exhibition-2026-poster.webp`,
    caption: 'A student explains the human excretory system model',
  },
}

// `source`  = original file name inside photos-raw/science-exhibition-2026/
// `slug`    = clean output name (lowercase, hyphens)
// `w`/`h`   = thumbnail size in px (used to reserve space and avoid layout shift)
// Captions use first-name-free wording on purpose: these are photos of children.
const raw = [
  {
    source: 'WhatsApp Image 2026-12-09 at 07.40.28.jpeg',
    slug: 'courtyard-red-carpet',
    category: 'Exhibition Day',
    w: 720, h: 540,
    alt: 'A long red carpet between tables of science models in the school courtyard',
    caption: 'Science models on display in the school courtyard',
  },
  {
    source: 'WhatsApp Image 2026-12-09 at 07.40.28 (1).jpeg',
    slug: 'courtyard-garlands',
    category: 'Exhibition Day',
    w: 720, h: 540,
    alt: 'Wide view of the exhibition tables decorated with marigold garlands',
    caption: 'The exhibition courtyard, ready for visitors',
  },
  {
    source: 'WhatsApp Image 2026-12-09 at 07.40.27.jpeg',
    slug: 'guests-viewing-models',
    category: 'Exhibition Day',
    w: 540, h: 720,
    alt: 'Guests looking at student science models on a decorated exhibition table',
    caption: 'Guests viewing student projects',
  },
  {
    source: 'WhatsApp Image 2026-12-09 at 07.40.28 (2).jpeg',
    slug: 'little-learners',
    category: 'Exhibition Day',
    w: 720, h: 540,
    alt: 'Young students standing with colourful cut-out displays',
    caption: 'Our little learners with colourful displays',
  },
  {
    source: 'WhatsApp Image 2026-12-09 at 07.39.53.jpeg',
    slug: 'lungs-model',
    category: 'Projects',
    w: 324, h: 720,
    alt: 'A student standing beside her hand-drawn lungs model',
    caption: 'A lungs model, explained by its young maker',
  },
  {
    source: 'WhatsApp Image 2026-12-09 at 07.40.29.jpeg',
    slug: 'water-cycle-model',
    category: 'Projects',
    w: 540, h: 720,
    alt: 'A student behind a 3D water cycle model showing condensation and precipitation',
    caption: 'The water cycle, built by hand',
  },
  {
    source: 'WhatsApp Image 2026-12-09 at 07.40.07.jpeg',
    slug: 'prize-winner-with-teacher',
    category: 'Winners',
    w: 540, h: 720,
    alt: 'A student holding a prize certificate, standing with her teacher',
    caption: 'Prize winner with her teacher',
  },
  {
    source: 'WhatsApp Image 2026-12-09 at 07.40.13.jpeg',
    slug: 'prize-winner-medal',
    category: 'Winners',
    w: 540, h: 720,
    alt: 'A smiling student holding a prize certificate and a medal',
    caption: 'Certificate and medal, well earned',
  },
  {
    source: 'WhatsApp Image 2026-12-09 at 07.40.27 (1).jpeg',
    slug: 'prize-distribution',
    category: 'Winners',
    w: 720, h: 540,
    alt: 'Teachers and school staff presenting a certificate to a student',
    caption: 'Prize distribution with our teachers',
  },
  {
    source: 'WhatsApp Image 2026-12-09 at 07.42.02.jpeg',
    slug: 'students-and-teachers',
    category: 'Our Students',
    w: 720, h: 540,
    alt: 'Students and teachers posing together in front of a brick wall display',
    caption: 'Students and teachers together',
  },
  {
    source: 'WhatsApp Image 2026-12-09 at 07.42.03.jpeg',
    slug: 'students-in-uniform',
    category: 'Our Students',
    w: 720, h: 540,
    alt: 'A row of students in maroon school uniforms',
    caption: 'Our students, proud and smiling',
  },
  {
    source: 'WhatsApp Image 2026-12-09 at 07.42.06.jpeg',
    slug: 'students-wooden-wheel',
    category: 'Our Students',
    w: 720, h: 540,
    alt: 'A group of students standing on a lawn in front of a giant wooden wheel',
    caption: 'A group photo on the lawn',
  },
]

export const photos = raw.map((p) => ({
  ...p,
  src: `${BASE}/${p.slug}.webp`,
  thumb: `${BASE}/${p.slug}-thumb.webp`,
}))

export default exhibition
