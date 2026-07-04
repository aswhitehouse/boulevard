# Boulevard — Official Website

Premium artist site for Boulevard, the soul / deep house / R&B duo of Andrew Whitehouse and David Pescott.

Built with Next.js (App Router), Tailwind CSS v4 and TypeScript. Ready to deploy on Vercel.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying to Vercel

Push this repo to GitHub and import it at [vercel.com/new](https://vercel.com/new) — no configuration needed. Or deploy directly from the CLI:

```bash
npx vercel
```

## Content

- **Hero** — full-width BOULEVARD wordmark with the BLVD target badge (`app/components/LogoMark.tsx`), pill menu and tagline in `app/components/Hero.tsx`.
- **Story** — `app/components/Story.tsx`, with the Mercedes image (`public/merc.png`) faded into the background.
- **Releases** — release data lives in `app/components/Releases.tsx`; artwork in `public/releases/`. Includes a "Coming Soon" tile.
- **Footer** — `app/components/Footer.tsx`. Spotify and Felltone links live here.
