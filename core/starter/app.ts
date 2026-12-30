import {defineApp} from '../../core/types.ts';
export default defineApp({
  live: false,
  name: 'App name',
  title: 'What you do.',
  accentLine: 'What you get.',
  intro: "One or two sentences. Write \"would\", because the app isn't built.",
  // media: {video: 'video.mp4', poster: 'poster.jpg', description: 'Animation: what happens in it.'},
  steps: [
    {title: 'First', text: 'What the person does.'},
    {title: 'Then', text: 'What they check.'},
    {title: 'Done', text: 'What they have at the end.'},
  ],
  faq: [
    {question: 'Can I download it?', answer: "No. It doesn't exist yet."},
  ],
});
