# ecom-1

React (Vite) with Tailwind CSS v4 and GSAP.

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Command           | What it does                    |
| ----------------- | ------------------------------- |
| `npm run dev`     | Start the development server    |
| `npm run build`   | Build for production to `dist/` |
| `npm run preview` | Preview the production build    |
| `npm run lint`    | Lint with Oxlint                |

## Structure

```
src/
  components/   UI components (Hero, Features)
  lib/gsap.js   GSAP setup and plugin registration
  App.jsx       Page layout
  index.css     Tailwind entry point
  main.jsx      React entry point
```

## Notes

- Import `gsap`, `ScrollTrigger` and `useGSAP` from `src/lib/gsap.js`.
- Run animations inside `useGSAP` with a `scope` ref so they are cleaned up automatically.
- Tailwind v4 needs no `tailwind.config.js`; customize the theme with `@theme` in `src/index.css`.
