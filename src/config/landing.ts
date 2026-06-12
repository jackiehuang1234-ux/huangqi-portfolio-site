export type LandingVariant = 'still-life' | 'portrait';

export const landingVariant: LandingVariant = 'still-life';

export const landingCovers = {
  'still-life': {
    label: 'Cover A',
    title: 'Editorial Still Life',
    image: '/assets/landing/cover-still-life.jpg',
  },
  portrait: {
    label: 'Cover B',
    title: 'Editorial Portrait',
    image: '/assets/landing/cover-portrait.jpg',
  },
} as const;

export const landingVideo = {
  video: '/assets/landing/landing-cover.mp4',
  poster: '/assets/landing/landing-cover-poster.jpg',
} as const;
