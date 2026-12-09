// Before/after slider pairs. Add more as Lucas captures them.
export type BeforeAfterPair = {
  before: string;
  after: string;
  caption?: string;
};

export const BEFORE_AFTER: Record<string, BeforeAfterPair[]> = {
  'retaining-walls': [
    {
      before: '/images/projects/aledo-silver-mist-retaining-wall/before-1-gallery.webp',
      after: '/images/projects/aledo-silver-mist-retaining-wall/after-1-gallery.webp',
      caption: 'Eroded slope and failed wall → new Silver Mist chopped stone retaining wall in Aledo, TX.',
    },
    {
      before: '/images/projects/aledo-silver-mist-retaining-wall/before-2-gallery.webp',
      after: '/images/projects/aledo-silver-mist-retaining-wall/after-2-gallery.webp',
      caption: 'Same wall from the patio side, with drainage corrected behind it.',
    },
  ],
  'rock-beds': [
    {
      before: '/images/projects/aledo-pool-walkway/img-2344-gallery.webp',
      after: '/images/projects/aledo-pool-walkway/img-2441-gallery.webp',
      caption: 'Concrete pavers and Tajas black gravel — pool walkway in Aledo, TX.',
    },
  ],
  'sod-installation': [
    {
      before: '/images/before-after/sod-1-before.webp',
      after: '/images/before-after/sod-1-after.webp',
      caption: 'Bare soil → fresh sod, prepped and laid in a single visit.',
    },
    {
      before: '/images/before-after/sod-2-before.webp',
      after: '/images/before-after/sod-2-after.webp',
      caption: 'Patchy lawn → uniform turf with tight seams.',
    },
  ],
};

// Featured pair for the homepage hero/proof block.
export const FEATURED_BEFORE_AFTER: BeforeAfterPair = BEFORE_AFTER['sod-installation'][0];
