# Vladyslav Hrabovskyi: portfolio

Personal portfolio of a software engineer in Kraków. It is a static site in English (`/en`) and Polish (`/pl`); `/` redirects to `/en`. It has a dark (default) and a light theme, a skill filter for projects, short video loops on the project cards, and project dialogs with screenshots and animated architecture diagrams.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Motion, next-themes.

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
| Skills, project stacks, links, images, videos, diagram nodes and edges | `src/content/shared.ts` |
| Name, email, profile links | `src/content/site.ts` |
| Content shape | `src/content/types.ts` |

Keep project order, node ids and image alt order the same in both languages. Stack names must match the names in `SKILLS` so the skill filter finds them. Project images and videos live in `public/projects`. Videos are silent 16:9 MP4 (H.264) loops; the first project image (or `poster`, for a project without a gallery) is shown until the video plays, and stays for visitors who prefer reduced motion.

## Photo and CV

- Put a photo at `public/avatar.jpg`. Without it the profile card shows initials.
- Put a CV at `public/cv.pdf`. The CV buttons (top of the page and contact section) open it in a new tab and appear only when the file exists.

Both are checked at build time, so rebuild or redeploy after adding them.

## Deploy to Vercel

1. Push the repository to GitHub.
2. In Vercel, choose **Add New, Project** and import the repository.
3. Keep the detected Next.js settings and deploy.

Canonical links, the sitemap and social previews use the production domain that Vercel provides.

## Credits

- Layout adapted from the Magic UI portfolio template by Dillion Verma (MIT, see `THIRD_PARTY_NOTICES.txt`).
- Profile card inspired by Ravi Katiyar's Profile Card on 21st.dev.
