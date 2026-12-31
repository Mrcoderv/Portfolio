# Raghav Vian Panthi — Portfolio

A personal portfolio website built with [Next.js](https://nextjs.org/), Tailwind CSS, and shadcn/ui.

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

| Path | Description |
|------|-------------|
| `app/` | Next.js App Router pages and API routes |
| `components/` | React components (hero, about, projects, etc.) |
| `public/` | Static assets served at the root URL |
| `public/cv/` | CV/Resume PDF file |
| `cv/` | Source copy of the CV (mirrors `public/cv/`) |

## CV / Resume

The "Download CV" buttons link to `/cv` (`app/cv/route.ts`), which downloads the latest PDF export of the CV in Google Docs. If that fails, it serves `public/cv/raghav_panthi_cv.pdf`.

To update the CV, edit the Google Doc. No commit or upload is needed. Keep sharing set to "Anyone with the link: Viewer".

## Build

```bash
pnpm build
pnpm start
```
