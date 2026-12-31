import {defineApp} from '../../core/types.ts';
export default defineApp({
  live: true,
  name: 'Binder scan',
  title: 'Film your binder once.',
  accentLine: "See what it's worth.",
  intro: 'For Pokémon card collectors. Turn the pages once, and the app would list your cards and estimate their value.',
  media: {video: 'video.mp4', poster: 'poster.jpg', description: 'Animation: a phone films a card binder while a page turns, ticks off 34 cards, and shows them as a digital binder with prices and a total of about $1,710.'},
  hero: {video: 'hero.mp4', poster: 'hero.jpg', description: 'Animation: a phone shows a digital binder of 34 cards worth about $1,710, while five cards turn in front of it, each with its price.', note: 'US market prices, 29 Dec 2026. Estimates.'},
  disclaimer: 'Independent idea, not affiliated with or approved by The Pokémon Company, Nintendo or any card marketplace.',
  free: 'It would include your first 20 cards, with their estimated prices.',
  steps: [
    {title: 'Film', text: 'Turn the pages, without stopping at every card.'},
    {title: 'Check', text: "Correct the few cards it isn't sure about."},
    {title: 'Browse', text: 'See every card, its estimated price and the total.'},
  ],
  faq: [
    {question: 'What do I get for $20 or $40?', answer: 'The same full app. $20 covers one year, and $40 is one payment with no subscription.'},
    {question: 'Would there be a free version?', answer: 'Yes. It would scan your first 20 cards and show their estimated prices, so you can see if it works for you before you pay.'},
    {question: 'Where would the prices come from?', answer: "From a card marketplace, with the source and the date shown. They'd be estimates: condition and version change a price a lot."},
    {question: 'Is the $1,710 in the video real?', answer: 'Yes, with two exceptions. It adds up the 34 cards shown, at US market prices on 29 December 2026 (TCGplayer, through TCGdex). One card uses a European price, and one without a price counts as zero. The app itself is only an idea.'},
    {question: 'Which cards would it read?', answer: "Pokémon cards first. The list of languages isn't decided yet."},
    {question: 'iPhone or Android?', answer: "Not decided. The page notes which phone you use when you sign up, and that helps choose which comes first."},
    {question: "What if it's never built?", answer: 'Then you pay nothing.'},
    {question: 'Can I download it?', answer: "No. It doesn't exist yet. The video is an animation of the idea."},
    {question: 'Will it read every card perfectly?', answer: 'Not promised. Glare, sleeves and look-alike cards are hard, so you would check the doubtful ones yourself.'},
    {question: 'Is it official?', answer: 'No. This is an independent idea, not affiliated with or approved by any card publisher.'},
  ],
});
