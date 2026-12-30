import {defineSite} from './core/types.ts';
// Shared by every page.
export default defineSite({
  brand: 'Not An App Yet',
  tagline: "App ideas that don't exist yet. Tell me which one I should build.",
  siteUrl: 'https://notanappyet-org.github.io',
  tallyFormId: 'VpVMVa',
  goatCounterCode: 'notanappyet',
  contactEmail: '',
  founder: {label: 'Founder price', note: 'Only for people who join before launch.'},
  prices: [
    {id: 'year', planned: '$30', founder: '$20', unit: 'a year'},
    {id: 'once', planned: '$60', founder: '$40', unit: 'once, forever'},
  ],
  social: {
    TikTok: 'https://www.tiktok.com/@not.an.app.yet',
    Instagram: 'https://www.instagram.com/notanappyet',
    YouTube: 'https://www.youtube.com/@notanappyet',
  },
});
