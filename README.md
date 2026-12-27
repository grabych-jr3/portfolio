# Vladyslav Hrabovskyi: portfolio

Personal portfolio of a Java backend developer in Kraków. It is a static site in English (`/en`) and Polish (`/pl`); `/` redirects to `/en`. It shows selected projects with interactive architecture diagrams.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

## Edit content

| What | Where |
|---|---|
| English texts | `src/content/en.ts` |
| Polish texts | `src/content/pl.ts` |
| Project stacks, links, diagram nodes and edges | `src/content/shared.ts` |
| Name, email, profile links | `src/content/site.ts` |
| Content shape | `src/content/types.ts` |

Keep project order and node ids the same in both languages.

## Photo and CV

- Put a photo at `public/avatar.jpg`. Without it the profile card shows initials.
- Put a CV at `public/cv.pdf`. The download button appears only when the file exists.

Both are checked at build time, so rebuild or redeploy after adding them.

## Deploy to Vercel

1. Push the repository to GitHub.
2. In Vercel, choose **Add New, Project** and import the repository.
3. Keep the detected Next.js settings and deploy.

Canonical links, the sitemap and social previews use the production domain that Vercel provides.

## Credits

- Layout adapted from the Hirael portfolio template by Mohammad Shehadeh (MIT, see `THIRD_PARTY_NOTICES.txt`).
- Profile card inspired by Ravi Katiyar's Profile Card on 21st.dev.
