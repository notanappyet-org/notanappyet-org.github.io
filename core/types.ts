/** Everything one app page can change. The layout, the form and the honesty wording live in core/. */
export interface AppConfig {
  /** false keeps the page hidden, except with `npm run preview`. */
  live: boolean;
  name: string;
  /** Headline: first line, then the line in the accent colour. */
  title: string;
  accentLine: string;
  intro: string;
  /** Files placed in the same folder. Leave out until the video exists. */
  media?: {video: string; poster: string; /** What the video shows, for people who can't see it. */ description: string};
  /** Square silent loop at the top, drawn on the page's background colour so that it has no visible frame. */
  hero?: {video: string; poster: string; description: string; /** Small line below, for example where a number comes from. */ note?: string};
  /** Small line above the footer links, for example "Not affiliated with ...". */
  disclaimer?: string;
  steps: Step[];
  faq: Question[];
  /** Leave out to use the shared prices from site.ts. */
  prices?: Price[];
  /** What the free plan would include, for example "5 items a month". Shown under the prices, not as a button, so that price clicks only count people who would pay. */
  free?: string;
}
export interface Step {title: string; text: string}
export interface Question {question: string; answer: string}
export interface Price {
  /** Used in the statistics, for example "year". Lowercase letters, digits and dashes. */
  id: string;
  /** Launch price you really plan to charge. Shown crossed out, always described as "planned". */
  planned: string;
  founder: string;
  unit: string;
  /** Name of the plan, for example "Basic". Only needed when the plans differ. */
  name?: string;
  /** What the plan would include, in a few words each. The plans then stack on a phone. */
  includes?: string[];
}
export interface SiteConfig {
  brand: string;
  tagline: string;
  siteUrl: string;
  tallyFormId: string;
  goatCounterCode: string;
  contactEmail: string;
  founder: {label: string; note: string};
  prices: Price[];
  social: Record<string, string>;
}
/** An app with what the build adds: its folder name and its theme. */
export interface App extends AppConfig {slug: string; theme: Theme}
export interface Theme {css: string; colors: Record<ColorName, string>}
export const COLOR_NAMES = ['bg', 'surface', 'text', 'muted', 'accent', 'on-accent'] as const;
export type ColorName = (typeof COLOR_NAMES)[number];
// These two only give you autocomplete and type checks.
export const defineApp = (config: AppConfig): AppConfig => config;
export const defineSite = (config: SiteConfig): SiteConfig => config;
