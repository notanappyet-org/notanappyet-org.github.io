import {readFileSync} from 'node:fs';
import {COLOR_NAMES, type ColorName, type Theme} from './types.ts';
export function loadTheme(file: string): Theme {
  const css = readFileSync(file, 'utf8'), colors = {} as Record<ColorName, string>;
  for (const name of COLOR_NAMES) {
    const value = css.match(new RegExp(`--${name}\\s*:\\s*(#[0-9a-f]{6})\\s*;`, 'i'))?.[1];
    if (!value) throw new Error(`${file}: --${name} is missing, or isn't a colour like #ffc52e`);
    colors[name] = value;
  }
  return {css, colors};
}
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const PAIRS: [ColorName, ColorName][] = [['text', 'bg'], ['muted', 'bg'], ['accent', 'bg'], ['text', 'surface'], ['muted', 'surface'], ['accent', 'surface'], ['on-accent', 'accent']];
/** Colour pairs that are too close to read comfortably. */
export const hardToRead = ({colors}: Theme): string[] => PAIRS.flatMap(([front, back]) => {
  const [hi, lo] = [luminance(colors[front]), luminance(colors[back])].sort((a, b) => b - a) as [number, number];
  const ratio = (hi + 0.05) / (lo + 0.05);
  return ratio < 4.5 ? [`--${front} on --${back} is hard to read (${ratio.toFixed(1)}, needs 4.5)`] : [];
});
