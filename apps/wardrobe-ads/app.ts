import {defineApp} from '../../core/types.ts';
export default defineApp({
  live: true,
  name: 'Video to listings',
  title: 'Film what you sell.',
  accentLine: 'Get every listing written.',
  intro: 'For people with a pile of clothes, tech or kitchen stuff to sell. Film each item for a few seconds. The app would ask for what is missing, then write the listings.',
  media: {video: 'guide.mp4', poster: 'guide.jpg', description: 'Three real items filmed with a phone: a pan, shorts and a salad spinner. A checklist ticks what was filmed and crosses what was forgotten, like the label or the size. A camera screen then shows what the app would ask: Show me the label.'},
  hero: {video: 'hero.mp4', poster: 'hero.jpg', description: 'Animation made of cut paper: a phone scrolls through written listings, with clothes around it.'},
  disclaimer: 'Independent idea, not affiliated with any marketplace or brand.',
  // Monthly only: the AI cost continues every month.
  prices: [
    {id: 'basic', name: 'Basic', planned: '$8', founder: '$5', unit: 'a month', includes: ['100 items a month', 'Asks for the label, the flaws and clearer shots', 'Writes the listing and picks the photos', 'Price range when it knows the item']},
    {id: 'plus', name: 'Plus', planned: '$15', founder: '$10', unit: 'a month', includes: ['Everything in Basic', 'Looks at your close-ups and points out possible flaws, on up to 60 items a month']},
  ],
  free: 'It would include 2 items a month, with everything in Basic.',
  steps: [
    {title: 'Film', text: 'A few seconds for each item, all in one go. The app would ask while you film: “Show me the label.” “Any flaw? Closer.”'},
    {title: 'Check', text: 'Correct the details. If the label or model is readable, you would also see a price range.'},
    {title: 'Copy', text: 'Paste each listing into the marketplace you use.'},
  ],
  faq: [
    {question: 'What is the difference between Basic and Plus?', answer: 'Basic would ask you to show the flaws you know about. Plus would also look at your close-ups and tell you what a buyer may notice, like a stain or tape on a corner.'},
    {question: 'Would there be a free version?', answer: 'Yes. 2 items a month, with everything in Basic, so you can see if it works for you before you pay.'},
    {question: 'Would Plus find every flaw?', answer: "No. It would miss some, and it can't see what you don't film. You would always check the item yourself."},
    {question: 'Where would the price range come from?', answer: 'From similar items for sale online. Those are asking prices, not sales, and they would only show when the app can identify the item. You would set your own price.'},
    {question: 'What if I only have one pile to sell?', answer: 'The free plan would cover 2 items a month. For more, you could pay for one month, then cancel.'},
    {question: 'Why is there a monthly limit?', answer: 'Because every listing costs money to write. The limits could still change a little before launch, and you would see them before you pay.'},
    {question: 'Which marketplaces would it work with?', answer: 'Any of them: you would copy the text and the photos, and paste them yourself.'},
    {question: 'Would it post the listings for me?', answer: 'Not planned.'},
    {question: 'iPhone or Android?', answer: 'Not decided. The page notes which phone you use when you sign up, and that helps choose which comes first.'},
    {question: "What if it's never built?", answer: 'Then you pay nothing.'},
    {question: 'Can I download it?', answer: "No. It doesn't exist yet. The items in the video are real, the app screen is only a drawing."},
  ],
});
