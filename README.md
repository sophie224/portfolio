# Sophiko Pkhikidze: portfolio

The source of [sophiko-pkhikidze.vercel.app](https://sophiko-pkhikidze.vercel.app), my personal site.

![Preview](public/thumbnail.png)

## Stack

Next.js (App Router), React, TypeScript and plain CSS. No UI or animation libraries. Hosted on Vercel.

## Worth a look

- **Two views of one page.** The Recruiter / Engineer switch changes what the page shows: a receipt or a skills list, a CV or a GitHub link. [`ModeToggle.tsx`](components/ModeToggle.tsx)
- **A draggable code comparison.** The same component in Angular and in React, on either side of a slider. [`MigrationSlider.tsx`](components/MigrationSlider.tsx)
- **An animated illustration.** A four-second story built on the Web Animations API. It plays when the card comes into view, rewinds when it leaves, and stays still with reduced motion. [`AdjarabetMocks.tsx`](components/AdjarabetMocks.tsx)
- **A card that knows where you are.** Adjarabet opens only in Georgia and Armenia, so only visitors from there get the link. [`GeoLinkCard.tsx`](components/GeoLinkCard.tsx)
- **Live page speed.** A small badge shows how this page loaded for you. [`PerfBadge.tsx`](components/PerfBadge.tsx)

## Run it

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).
