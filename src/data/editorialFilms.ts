// Illustrative, silent footage, downloaded under Mixkit's commercial Free License.
// Source details and edits are documented in EDITORIAL_IMAGE_SOURCES.md.
export const editorialFilms = {
  arrival: {
    src: '/assets/editorial/film/arrival.mp4',
    poster: '/assets/editorial/film/arrival.webp',
    alt: 'A slow cinematic approach through glass to a warm timber meeting space, followed by a close view of its table and chairs.',
    label: 'Doxa editorial film',
    credit: [
      { label: 'Glass and timber interior', url: 'https://mixkit.co/free-stock-video/modern-living-room-with-wooden-furniture-3090/' },
      { label: 'Interior detail', url: 'https://mixkit.co/free-stock-video/minimalist-room-with-wooden-furniture-3091/' },
    ],
  },
  enterprise: {
    src: '/assets/editorial/film/enterprise.mp4',
    poster: '/assets/editorial/film/enterprise.webp',
    alt: 'A slow aerial camera movement over illuminated glass buildings at blue hour.',
    label: 'Enterprise editorial film',
    credit: [{ label: 'City at blue hour', url: 'https://mixkit.co/free-stock-video/aerial-view-of-the-glass-corporate-buildings-of-a-big-49845/' }],
  },
  digital: {
    src: '/assets/editorial/film/digital.mp4',
    poster: '/assets/editorial/film/digital.webp',
    alt: 'A slow close-up of hands moving across a minimal workspace with a computer keyboard and mouse.',
    label: 'Digital solutions editorial film',
    credit: [{ label: 'Workspace detail', url: 'https://mixkit.co/free-stock-video/hands-working-with-mouse-and-keyboard-over-a-white-desk-50609/' }],
  },
} as const;

export type EditorialFilm = typeof editorialFilms[keyof typeof editorialFilms];
