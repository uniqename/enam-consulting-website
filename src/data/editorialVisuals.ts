// Original photographs used for editorial context; never presented as Doxa premises,
// client systems or documentary records. See EDITORIAL_IMAGE_SOURCES.md.
export const editorialPhotos = {
  meeting: { src: '/assets/editorial/meeting.webp', alt: 'A contemporary meeting space with warm timber, a long table and natural daylight', credit: 'Neon Wang', source: 'https://unsplash.com/photos/modern-conference-room-with-long-wooden-table-and-chairs-rm3PeMyY2GU' },
  staircase: { src: '/assets/editorial/stair-wood.webp', alt: 'Sculptural timber architecture with warm light tracing a curved staircase', credit: 'Declan Sun', source: 'https://unsplash.com/photos/modern-wooden-staircase-with-warm-ambient-lighting-J9NFc4iJmrA' },
  structure: { src: '/assets/editorial/stair-concrete.webp', alt: 'Architectural lines and a concrete staircase with a warm wooden handrail', credit: 'Leon Jacobs', source: 'https://unsplash.com/photos/modern-curved-staircase-with-a-concrete-pillar-84XbZreMq2c' },
  innovation: { src: '/assets/editorial/stair-light.webp', alt: 'Curved architectural forms illuminated by natural light and a warm accent', credit: 'Declan Sun', source: 'https://unsplash.com/photos/modern-curved-staircase-with-ambient-lighting-RNOShK006ZU' },
  digital: { src: '/assets/editorial/digital.webp', alt: 'A laptop, smartphone and notebook arranged on a sunlit desk', credit: 'Jakub Żerdzicki', source: 'https://unsplash.com/photos/laptop-phone-and-notebook-on-a-wooden-desk-MCqZOgLkZVk' },
  journal: { src: '/assets/editorial/journal.webp', alt: 'An open notebook, pen and coffee on a timber desk', credit: 'Kelly Sikkema', source: 'https://unsplash.com/photos/notebook-pen-headphones-and-coffee-on-a-wooden-desk-wl2qQ2JHMXA' },
} as const;
export type EditorialPhoto = typeof editorialPhotos[keyof typeof editorialPhotos];

type AppScreen = {src: string; alt: string};
type AppVisual = {kind:'app'; name: string; store: string; screens: AppScreen[]};
type PhotoVisual = {kind:'photo'; photo: EditorialPhoto};
export const projectVisuals: Record<string,AppVisual|PhotoVisual> = {
  'enterprise-grc': {kind:'photo', photo:editorialPhotos.digital},
  homelinkgh: {kind:'app', name:'HomeLinkGH', store:'https://apps.apple.com/gh/app/homelinkgh/id6747714752', screens:[
    {src:'/assets/editorial/homelink-1.webp',alt:'HomeLinkGH published welcome screen'},
    {src:'/assets/editorial/homelink-3.webp',alt:'HomeLinkGH published service discovery screen'},
    {src:'/assets/editorial/homelink-2.webp',alt:'HomeLinkGH published service bundles screen'},
  ]},
  beacon: {kind:'app', name:'Beacon', store:'https://apps.apple.com/gh/app/beacon-dv-support-app/id6747919151', screens:[
    {src:'/assets/editorial/beacon-1.webp',alt:'Beacon published home screen with support options'},
    {src:'/assets/editorial/beacon-5.webp',alt:'Beacon published educational resources screen'},
  ]},
  faithklinik: {kind:'app', name:'Faith Klinik Ministries', store:'https://apps.apple.com/gh/app/faith-klinik-ministries/id6748827319', screens:[
    {src:'/assets/editorial/faith-4.webp',alt:'Faith Klinik published member navigation screen'},
    {src:'/assets/editorial/faith-2.webp',alt:'Faith Klinik published membership journey screen'},
  ]},
};
