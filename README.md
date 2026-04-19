# Radio Kaldaya

Website for Radio Kaldaya — an Italian online radio station. Built with React, TypeScript, and Vite.

## Stack

- **React 18** + **TypeScript**
- **Vite** — dev server and bundler
- **Tailwind CSS** — styling
- **React Router v7** — client-side routing
- **Supabase** — backend/database
- **Lucide React** — icons

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero section with play button, live now banner, and show grid |
| `/storia` | Storia — history of the radio |
| `/archivio` | Archivio — archive of past shows |
| `/eventi` | Eventi — upcoming events and newsletter signup |

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | TypeScript type check without emitting |

## Project Structure

```
src/
├── assets/          # SVG logos and static assets
├── components/
│   ├── AudioPlayer.tsx
│   ├── Layout.tsx
│   └── ScrollToTop.tsx
├── contexts/
│   └── AudioContext.tsx
├── pages/
│   ├── Home.tsx
│   ├── Storia.tsx
│   ├── Archivio.tsx
│   └── Eventi.tsx
├── App.tsx
├── main.tsx
└── index.css
```
