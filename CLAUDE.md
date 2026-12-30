# Not An App Yet: idea pages

Static pages that test app ideas before anything is built. Read README.md for the structure and commands.

- `core/` is shared by every page. An app is only its folder in `apps/`: data in `app.ts`, styling in `theme.css`, media. If one app needs a layout change, add a typed option to the core.
- Before every commit: `npm run check && npm run preview`, then look at a phone-size screenshot (390 px wide, and 360 px).
- Pushing to `main` publishes the site.

## Rules for the content

- "Not built yet" stays visible next to every signup button and the prices. Never add invented reviews, user numbers, countdowns, places left or download buttons.
- The founder price is a promise, and the crossed-out price is always described as the planned launch price.
- Say "would" for what an app does. Don't promise anything already known to be impossible.
- No official card images, logos or claims of affiliation.
- Plain, short English for phone readers.

## Measuring

GoatCounter counts visits and the first click on the signup button (`<app>-join`) and on each price (`<app>-price-<id>`). Tally receives the hidden fields `app`, `price` and `phone`. Don't rename them.
