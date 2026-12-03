# Portfolio

Personal portfolio built with React, Vite, TypeScript, and Tailwind CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start the development server       |
| `npm run build`   | Type-check and build into `dist/`  |
| `npm run preview` | Serve the production build locally |
| `npm run lint`    | Run ESLint                         |

## Structure

```
index.html          page metadata and entry point
public/             images, favicon, and other static files
originals/          source PNGs of the WebP images (not deployed)
src/
  main.tsx          React entry
  App.tsx           page layout
  components/       page sections
  theme/            light/dark theme provider
  styles/           global CSS and font faces
  assets/fonts/     self-hosted Inter and JetBrains Mono
```
