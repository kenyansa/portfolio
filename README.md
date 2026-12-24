# Portfolio

The personal site of Justine Kenyansa, a full-stack engineer in Nairobi.

React, React Router, TypeScript and Tailwind CSS. Every page is built ahead of time as HTML, so there is no server to run. The one exception is a small Vercel function that counts visits.

## Run it

You need Node.js 24.

```sh
npm install
npm run dev
```

## Check it

```sh
npm run lint
npm run typecheck
npm run test:unit      # the demo's logic
npm run build
npm run budgets        # file sizes, after a build
npm run test:e2e       # browser and accessibility tests, after a build
```

The browser tests need `npx playwright install --only-shell chromium` once. CI also runs Lighthouse against the limits in `lighthouserc.json`.

## Where things are

- `app/data/profile.ts`: location, contact details and work experience. Anything empty is left off the site.
- `app/data/pages.ts`: the pages to build. Add a new page here and in `app/routes.ts`.
- `app/content/work/`: the case studies.
- `app/features/demo/`: the interactive demo. `model.ts` holds all of its logic.
- `api/visits.mjs`: counts visits, using an Upstash Redis database connected to the Vercel project. The footer shows the number from 100 up, and nothing if the database is missing.
- `scripts/postbuild.mjs`: adds a content security policy to each page, with inline scripts allowed by hash.
