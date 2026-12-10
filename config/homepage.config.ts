/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["top-gifts","gift-comparison"],
    guides: ["gift-guide","occasion","card-ideas"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Gift Ideas & Card Inspiration',
    heroFallbackDescription: 'Personality-matched gift guides and card ideas for every occasion.',
    heroCtaText: 'Find The Gift',

    featuredEyebrow: 'Seasonal',
    featuredTitle: 'This Season’s Picks',

    destinationsEyebrow: 'Curated',
    destinationsTitle: 'Top Gift Round-Ups',
    destinationsSubtitle: 'Gift lists for every budget and personality',

    guidesEyebrow: 'Occasions',
    guidesTitle: 'Gift Guides by Occasion',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Gift Ideas',

    emptyStateTitle: 'Wrapping Something Up',
    emptyStateDescription: 'Fresh gift guides are in the wrapping room right now.',

    newsletterTitle: 'Never Give a Boring Gift',
    newsletterDescription: 'New gift ideas and card inspiration, weekly',
  },
};
