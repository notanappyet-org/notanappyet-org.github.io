import {defineApp} from '../../core/types.ts';
export default defineApp({
  live: true,
  name: 'Binder scan',
  title: 'Film your binder once.',
  accentLine: 'Every card, scanned.',
  intro: 'Turn the pages in front of your phone. The app would find each card and build your digital binder.',
  media: {video: 'video.mp4', poster: 'poster.jpg', description: 'Animation: a phone films a card binder while a page turns, ticks off 34 cards, and shows them as a digital binder.'},
  steps: [
    {title: 'Film', text: 'Turn the pages, without stopping at every card.'},
    {title: 'Check', text: "Correct the few cards it isn't sure about."},
    {title: 'Browse', text: 'See your whole collection on your phone.'},
  ],
  faq: [
    {question: 'Can I download it?', answer: "No. It doesn't exist yet. The video is an animation of the idea."},
    {question: 'Will it read every card perfectly?', answer: 'Not promised. Glare, sleeves and look-alike cards are hard, so you would check the doubtful ones yourself.'},
    {question: 'Is it official?', answer: 'No. This is an independent idea, not affiliated with or approved by any card publisher.'},
  ],
});
