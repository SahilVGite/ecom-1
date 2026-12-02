# ORVA

A demo fashion store built with React (Vite), Tailwind CSS v4, GSAP, Lenis and React Router.

## Getting started

```bash
npm install
npm run dev
```

| Command           | What it does                    |
| ----------------- | ------------------------------- |
| `npm run dev`     | Start the development server    |
| `npm run build`   | Build for production to `dist/` |
| `npm run preview` | Preview the production build    |
| `npm run lint`    | Lint with Oxlint                |

## Pages

| Route           | Contents                                                                                 |
| --------------- | ---------------------------------------------------------------------------------------- |
| `/`             | Video hero, horizontal category gallery, new arrivals, campaign film, shop the look      |
| `/shop`         | Animated filters, search, sort, grid size, saved items (`?cat=women`, `?cat=saved`, ...) |
| `/product/:id`  | Zoomable gallery, colour and size pickers, add to bag, related products                  |

## Structure

```
src/
  components/
    layout/    Header, Footer, Preloader, CartDrawer, Cursor, Toast
    home/      Home page sections
    product/   Product page sections
    ui/        Reusable pieces (ProductCard, Marquee, RevealText, ...)
  context/     Bag and wishlist state; page transitions
  data/        products.js (catalogue and categories)
  hooks/       useIntro (page entrance animations)
  lib/         GSAP setup, smooth scroll, image URLs, helpers
  pages/       Home, Shop, Product, NotFound
public/media/  Videos and their poster images
```

## Editing content

- **Products:** edit `src/data/products.js`. `photo` is an Unsplash photo id.
- **Colours and fonts:** edit the `@theme` block in `src/index.css`.
- **Currency:** edit `src/lib/format.js`.
- **Videos:** replace the files in `public/media/`.

## Animation notes

- Import GSAP and its plugins from `src/lib/gsap.js`.
- Use `useIntro` for anything visible when a page opens, so it waits for the preloader or page curtain.
- Use `TLink` instead of a plain link to get the page transition.
- Visitors who ask their system to reduce motion get a calm version without the preloader, pinning or autoplay.

## Limits

This is a front-end demo. There is no backend, checkout or payment, and the newsletter form sends nothing.
The bag and saved items are stored in the browser. Product names, prices, ratings and review counts are made up.

When deploying to static hosting, send unknown paths to `index.html` so that `/shop` and `/product/...` load directly.

## Media

Photos are loaded from the [Unsplash](https://unsplash.com/license) image CDN. Videos are from
[Mixkit](https://mixkit.co/license/). Check both licences, and replace the media with your own product
photography, before using this commercially.
