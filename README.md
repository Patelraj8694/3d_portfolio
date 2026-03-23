# Raj Patel Portfolio

Personal portfolio for Raj Patel, focused on AI software engineering, backend systems, and full-stack product work.

This project is built with Next.js 14, React 18, TypeScript, Tailwind CSS, GSAP, Framer Motion, Spline, and Resend. It also supports optional realtime features such as live cursors, presence, and chat through a separate backend service.

## Features

- Personalized hero, about, experience, and projects content
- Interactive 3D keyboard and animated landing page
- Resend-powered contact form via `/api/send`
- Optional realtime layer with `NEXT_PUBLIC_WS_URL`
- Render-ready deployment with [`render.yaml`](./render.yaml)

## Tech Stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js 14, React 18, TypeScript |
| Styling | Tailwind CSS, Shadcn UI |
| Motion | GSAP, Framer Motion |
| 3D | Spline Runtime |
| Email | Resend |
| Deployment | Render |

## Local Development

### Prerequisites

- Node.js 22
- npm

The repo includes [`.nvmrc`](./.nvmrc) and `package.json` engines to keep the Node version consistent.

### Install

```bash
npm ci
```

### Environment Variables

Copy [`.env.example`](./.env.example) to `.env.local` and fill in what you need.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, for contact form | Resend API key |
| `RESEND_FROM_EMAIL` | Yes, for contact form | Verified sender email |
| `NEXT_PUBLIC_SITE_URL` | Optional | Public site URL for metadata and OG tags |
| `NEXT_PUBLIC_WS_URL` | Optional | Realtime backend URL |
| `NEXT_PUBLIC_ENABLE_DEV_EFFECTS` | Optional | Re-enable heavier visual effects in local dev |
| `UMAMI_DOMAIN` | Optional | Umami script URL |
| `UMAMI_SITE_ID` | Optional | Umami website ID |

### Run

```bash
npm run dev
```

If your local `.next` cache gets weird on Windows, use:

```bash
npm run dev:clean
```

## Project Customization

The main content lives in these files:

- [`src/data/config.ts`](./src/data/config.ts): profile details, SEO, social links, resume links
- [`src/data/constants.ts`](./src/data/constants.ts): skills and experience
- [`src/data/projects.tsx`](./src/data/projects.tsx): portfolio projects
- [`public/assets/resume/`](./public/assets/resume): resume PDFs
- [`public/assets/`](./public/assets): static images and assets

## Realtime Features

Realtime features are optional. If `NEXT_PUBLIC_WS_URL` is unset, the site still works normally without live cursors, chat, or presence.

To make the realtime layer your own, deploy a separate backend and point `NEXT_PUBLIC_WS_URL` to it.

## Deploying on Render

This app should be deployed as a `Web Service`, not a `Static Site`, because it includes a server route for the contact form.

### Blueprint Deploy

1. Push this repo to GitHub.
2. In Render, click `New` -> `Blueprint`.
3. Select your repository.
4. Render will detect [`render.yaml`](./render.yaml).
5. Provide these required environment variables:
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL`
6. Deploy.

### Manual Render Setup

If you prefer manual setup, create a Render `Web Service` with:

- Runtime: `Node`
- Node version: `22`
- Build command: `npm ci && npm run build`
- Start command: `npm run start -- --hostname 0.0.0.0 --port $PORT`

The default Render region in [`render.yaml`](./render.yaml) is `singapore`, which is typically the closest Render region for New Zealand.

## GitHub Notes

These should not be committed:

- `node_modules/`
- `.next/`
- `.env.local`
- local debug logs such as `.codex-*.log`

These should stay in the repo:

- `src/`
- `public/`
- `.env.example`
- `package.json`
- `package-lock.json`
- `render.yaml`
- `.nvmrc`

## Credits

This repo started from a 3D portfolio template and has been customized for Raj Patel's content, deployment flow, and environment setup.
