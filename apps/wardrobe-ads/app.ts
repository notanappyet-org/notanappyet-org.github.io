import {defineApp} from '../../core/types.ts';
export default defineApp({
  live: true,
  name: 'Wardrobe listings',
  title: 'Film your clothes once.',
  accentLine: 'Get every listing written.',
  intro: 'For people who sell clothes second-hand. Film each piece for a few seconds, and the app would pick the photos and write the listings.',
  media: {video: 'video.mp4', poster: 'poster.jpg', description: 'Animation made of cut paper: clothes pile up on a chair, a phone films each piece once, and eight written listings appear.'},
  hero: {video: 'hero.mp4', poster: 'hero.jpg', description: 'Animation made of cut paper: a phone scrolls through written listings, with clothes around it.'},
  disclaimer: 'Independent idea, not affiliated with any marketplace.',
  // Yearly only: the AI cost continues every month.
  prices: [
    {id: 'year', planned: '$30', founder: '$20', unit: 'a year'},
  ],
  steps: [
    {title: 'Film', text: 'A few seconds for each piece, all in one video.'},
    {title: 'Check', text: 'Correct the size and condition, and set your price.'},
    {title: 'Copy', text: 'Paste each listing into the marketplace you use.'},
  ],
  faq: [
    {question: 'What do I get for $20?', answer: 'The full app for one year. There would be a fair monthly limit, because every listing costs money to write. The limit would be shown before you pay.'},
    {question: 'Which marketplaces would it work with?', answer: 'Any of them: you would copy the text and the photos, and paste them yourself.'},
    {question: 'Would it post the listings for me?', answer: 'Not planned.'},
    {question: 'Would it choose the price?', answer: 'No. You would set it yourself.'},
    {question: 'Would it get everything right?', answer: "Not promised. It can't see a size without the label, or a flaw you don't film. You would check each listing before posting it."},
    {question: 'iPhone or Android?', answer: 'Not decided. The page notes which phone you use when you sign up, and that helps choose which comes first.'},
    {question: "What if it's never built?", answer: 'Then you pay nothing.'},
    {question: 'Can I download it?', answer: "No. It doesn't exist yet. The video is an animation of the idea."},
  ],
});
