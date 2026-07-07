# AGENTS.md

## Project Overview

This project is a simple landing page for Shidda Camps. It promotes the next calisthenics camp at the end of August and keeps the experience focused on a single booking action.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router |
| Styling | Tailwind CSS 4 with custom global CSS |
| Icons | Lucide React |
| Deployment | Netlify |

## Key Directories

| Path | Purpose |
| --- | --- |
| `src/routes/index.tsx` | Main landing page content and camp information |
| `src/routes/__root.tsx` | HTML shell and page metadata |
| `src/styles.css` | Global styles, brand colors, buttons, and responsive helpers |
| `public/camp-reference.png` | Visual reference image used as the page background |
| `netlify.toml` | Netlify build and dev configuration |

## Coding Conventions

- Keep the site intentionally concise. The homepage should prioritize the camp name, date timing, basic details, and booking CTA.
- Prefer editing the existing route and global stylesheet over adding new components for small content changes.
- Use Tailwind utilities for layout and one-off sizing, with `src/styles.css` for reusable visual treatments such as buttons and panels.
- Keep cards restrained, with border radius at 8px or less unless the existing design changes.
- Do not add persistence or data storage unless a booking workflow is explicitly requested.

## Non-Obvious Decisions

The booking action uses a `mailto:` link because no booking system, phone number, payment flow, or form destination was provided. This keeps the page functional without introducing a backend or collecting data that has nowhere to go.
