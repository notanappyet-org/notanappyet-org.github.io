import type {App, SiteConfig, Theme} from './types.ts';
const esc = (s: string) => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]!);
const each = <T>(list: T[], render: (item: T) => string) => list.map(render).join('');
interface Shell {title: string; description: string; theme: Theme; path: string; image?: string; body: string; script?: string}
export function createTemplates(site: SiteConfig, baseCss: string, clientJs: string) {
  const shell = ({title, description, theme, path, image = 'profile.png', body, script}: Shell) => {
    const root = path ? '../' : '';
    return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="${theme.colors.bg}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${site.siteUrl}/${path}"><meta property="og:image" content="${site.siteUrl}/${image}">
<link rel="icon" href="${root}profile.png"><style>@layer base{${baseCss.replaceAll('ROOT', root)}}
${theme.css}</style></head><body><div class="wrap">
<header><img src="${root}profile.png" alt="" width="36" height="36"><a href="${root || './'}">${esc(site.brand)}</a></header>
${body}
<footer><nav>${each(Object.entries(site.social), ([name, url]) => `<a href="${esc(url)}">${esc(name)}</a>`)}<a href="${root}privacy/">Privacy</a></nav></footer></div>
${site.goatCounterCode ? `<script data-goatcounter="https://${site.goatCounterCode}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>` : ''}${script ? `<script>${script}</script>` : ''}</body></html>`;
  };
  // The form loads only after a price click, and receives the app name, the chosen price and the phone type.
  const form = (app: App) => site.tallyFormId
    ? `<div class="form"><iframe height="208" data-form="https://tally.so/embed/${site.tallyFormId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1&app=${app.slug}" title="Early access to ${esc(app.name)}"></iframe></div><script src="https://tally.so/widgets/embed.js" async></script>`
    : `<p class="todo">The signup form goes here once <b>tallyFormId</b> is filled in.</p>`;
  const offer = (app: App) => `<div class="offer" data-app="${app.slug}"><p class="founder"><b>${esc(site.founder.label)}</b> ${esc(site.founder.note)}</p>
<div class="prices">${each(app.prices ?? site.prices, p => `<button type="button" class="price" data-price="${esc(p.id)}" aria-expanded="false" aria-controls="early"><s><span class="sr">Planned launch price: </span>${esc(p.planned)}</s><strong><span class="sr">Founder price: </span>${esc(p.founder)}</strong><span class="unit">${esc(p.unit)}</span><span class="go">Get this price</span></button>`)}</div>
<p class="calm">Not built yet. Nothing to pay today.</p><p class="small">Crossed-out: planned launch prices, in US dollars.</p>
<div class="early" id="early" tabindex="-1" hidden><h2 class="picked">You picked the founder price.</h2><p>The app isn't built yet, so there's nothing to pay. Leave your email to get early access and keep this price. I'll only write about this app.</p>${form(app)}<p class="small"><a href="../privacy/" target="_blank" rel="noopener">What happens to your email</a></p></div></div>`;
  const appPage = (app: App) => shell({
    title: `${app.title} ${app.accentLine}`, description: `${app.intro} App idea, not built yet.`, theme: app.theme,
    path: `${app.slug}/`, image: app.media && `${app.slug}/${app.media.poster}`, script: clientJs,
    body: `<main><div class="hero"><div><p class="status">App idea. Not built yet.</p><h1>${esc(app.title)} <em>${esc(app.accentLine)}</em></h1><p class="lead">${esc(app.intro)}</p>${app.result ? `<div class="result"><img src="${esc(app.result.image)}" alt="" width="440" height="290"><p>${esc(app.result.lines[0])} <em>${esc(app.result.lines[1])}</em></p></div>` : ''}${offer(app)}</div>
${app.media ? `<video class="film" src="${esc(app.media.video)}" poster="${esc(app.media.poster)}" controls muted loop playsinline preload="metadata" aria-label="${esc(app.media.description)}"></video>` : ''}</div>
<section class="steps"><h2>How it would work</h2><ol>${each(app.steps, s => `<li><b>${esc(s.title)}</b><span>${esc(s.text)}</span></li>`)}</ol></section>
<section class="faq"><h2>Questions</h2>${each(app.faq, q => `<details><summary>${esc(q.question)}</summary><p>${esc(q.answer)}</p></details>`)}</section></main>
<div class="bar" hidden><p><b>${esc(site.founder.label)}</b> Not built yet</p><button type="button">See prices</button></div>`,
  });
  const homePage = (apps: App[], theme: Theme) => shell({
    title: site.brand, description: site.tagline, theme, path: '',
    body: `<main><div class="intro"><h1>Which app should I build?</h1><p class="lead">These are ideas, not finished apps. Open the one you'd use.</p></div>
<div class="cards">${each(apps, ({slug, title, accentLine, intro, theme: {colors: c}}) => `<a class="card" href="${slug}/" style="--bg:${c.bg};--text:${c.text};--accent:${c.accent}"><h2>${esc(title)} <em>${esc(accentLine)}</em></h2><p>${esc(intro)}</p></a>`)}</div></main>`,
  });
  const privacyPage = (theme: Theme) => shell({
    title: `Privacy | ${site.brand}`, description: 'What happens to your email.', theme, path: 'privacy/',
    body: `<main class="prose"><h1>Privacy</h1><p>If you ask for early access, I keep your email, the app and price you chose, and whether you use an iPhone or Android, which the page detects. I use them to decide what to build and to tell you if that app launches.</p><p>Signups are collected with Tally, a form service. Visits and price clicks are counted with GoatCounter, without cookies. I don't sell or share your email.</p><p>To be removed, ${site.contactEmail ? `write to <a href="mailto:${esc(site.contactEmail)}">${esc(site.contactEmail)}</a>` : 'send me a message on one of the accounts below'}.</p></main>`,
  });
  return {appPage, homePage, privacyPage};
}
