# App pages

One shared core, and one small folder per app idea.

    core/                 the common piece: layout, form, price clicks, checks
    site.ts               shared data: brand, accounts, form, counter, default prices
    theme.css             colours of the home and privacy pages
    apps/binder-scan/
      app.ts              the words, steps, questions and prices of this app
      theme.css           its colours, and any styling change
      video.mp4, poster.jpg

## Commands

Node 22.18 or later.

    npm run new -- my-app   # creates apps/my-app from the starter
    npm run preview         # builds ./site, drafts included
    npm run build           # builds ./site with the apps marked live: true
    npm install && npm run check   # type check

The folder name becomes the address. To add an app, touch only its folder.

## app.ts

Data only, no HTML. `AppConfig` in `core/types.ts` lists every field, so the editor completes and checks them. Leave out `prices` to use the shared ones. A price can have a `name` and an `includes` list when the plans differ. `free` describes the free plan in one line. `hero` is a square silent loop for the top of the page. Draw it on the theme's `--bg` colour and keep it under 2 MB.

## theme.css

Six colours are required: `--bg`, `--surface`, `--text`, `--muted`, `--accent`, `--on-accent`. The build warns when two of them are hard to read together. `--font-title`, `--font-text`, `--radius` and `--title-size` are optional.

Any rule you add wins over the core, without `!important`. A font file can sit in the app's folder. If two apps need the same change, move it to the core as an option.

## Rules built into the core

- Every page says "not built yet" next to the signup button and the prices. An app can't change that from its config.
- `planned` is a launch price you really intend to charge, and people who join before launch really get the `founder` price.
- No countdown, invented reviews, user numbers or places left.

## Form and counter

- **Tally:** one form with email, one optional question, and three hidden fields named `app`, `price` and `phone`. The page fills them in; `phone` is `iphone`, `android` or `other` (a computer). Put its id in `tallyFormId`.
- **GoatCounter:** put the part before `.goatcounter.com` in `goatCounterCode`. The signup button appears as the event `binder-scan-join`, price clicks as `binder-scan-price-year` and so on. In Tally, `price` is `none` when no price was picked.

In each profile, link to the app you are posting about and name the platform: `/binder-scan/?campaign=tiktok`, `instagram` or `youtube`. GoatCounter lists them under Campaigns, and the canonical address keeps them counted as one page.

## Publish

Push to the GitHub repository `notanappyet-org.github.io` and set Pages to use GitHub Actions. The workflow checks, builds and publishes.
