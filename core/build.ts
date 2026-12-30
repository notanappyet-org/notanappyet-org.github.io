// Writes the whole site into ./site. Needs Node 22.18 or later, and no packages.
import {cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import site from '../site.ts';
import {createTemplates} from './templates.ts';
import {hardToRead, loadTheme} from './theme.ts';
import type {App, AppConfig} from './types.ts';
const ROOT = join(import.meta.dirname, '..'), OUT = join(ROOT, 'site'), APPS = join(ROOT, 'apps');
const preview = process.argv.includes('--preview'), core = (f: string) => readFileSync(join(import.meta.dirname, f), 'utf8');
const warn = (where: string, text: string) => console.warn(`${where}: ${text}`);
const write = (path: string, html: string) => { mkdirSync(join(OUT, path), {recursive: true}); writeFileSync(join(OUT, path, 'index.html'), html); };

const apps: App[] = [];
for (const slug of readdirSync(APPS, {withFileTypes: true}).filter(d => d.isDirectory()).map(d => d.name).sort()) {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`apps/${slug}: use only lowercase letters, digits and dashes`);
  const config = (await import(pathToFileURL(join(APPS, slug, 'app.ts')).href)).default as AppConfig;
  if (config.live || preview) apps.push({...config, slug, theme: loadTheme(join(APPS, slug, 'theme.css'))});
}
rmSync(OUT, {recursive: true, force: true});
cpSync(join(import.meta.dirname, 'assets'), OUT, {recursive: true});
writeFileSync(join(OUT, '.nojekyll'), '');
const {appPage, homePage, privacyPage} = createTemplates(site, core('base.css'), core('client.js')), brand = loadTheme(join(ROOT, 'theme.css'));
for (const problem of hardToRead(brand)) warn('theme.css', problem);
for (const app of apps) {
  const dir = join(APPS, app.slug);
  for (const problem of hardToRead(app.theme)) warn(`apps/${app.slug}/theme.css`, problem);
  for (const file of [app.media?.video, app.media?.poster, app.hero?.video, app.hero?.poster].filter(f => f !== undefined)) if (!existsSync(join(dir, file))) warn(`apps/${app.slug}`, `${file} is missing`);
  // Pictures, videos and fonts are published. The config and the theme are not.
  cpSync(dir, join(OUT, app.slug), {recursive: true, filter: f => !/\.(ts|css)$/.test(f)});
  write(app.slug, appPage(app));
}
write('', homePage(apps, brand));
write('privacy', privacyPage(brand));
if (!site.goatCounterCode) warn('site.ts', 'goatCounterCode is empty, so visits and price clicks are not counted');
if (!site.tallyFormId) warn('site.ts', 'tallyFormId is empty, so nobody can sign up yet');
console.log(`Built ${apps.length} app page(s): ${apps.map(a => a.slug).join(', ')}`);
