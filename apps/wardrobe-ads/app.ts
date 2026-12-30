import {defineApp} from '../../core/types.ts';
export default defineApp({
  live: false,
  name: 'Wardrobe ads',
  title: 'Film your wardrobe.',
  accentLine: 'Get every ad written.',
  intro: 'Film what you want to sell. The app would pick the photos and write one ad for each item.',
  // Yearly only: the AI cost continues every month.
  prices: [
    {id: 'year', planned: '$30', founder: '$20', unit: 'a year'},
  ],
  steps: [
    {title: 'Film', text: 'One video, all the clothes you want to sell.'},
    {title: 'Check', text: 'Correct the size, condition and price.'},
    {title: 'Copy', text: 'Paste each ad into the marketplace you use.'},
  ],
  faq: [
    {question: 'Can I download it?', answer: "No. It doesn't exist yet."},
    {question: 'Would it post the ads for me?', answer: 'Not planned. You would copy and paste them yourself.'},
  ],
});
