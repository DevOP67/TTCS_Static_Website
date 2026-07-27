# TTCS Website

Static marketing website for TTCS ("Trust The Best"), a Bangalore-based revenue scaling
partner for industrial manufacturers of structural leno mesh bags, high tenacity
reinforcement yarn, and fiber-reinforced plastic (FRP).

## Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/) — app shell and dev/build tooling
- [react-router-dom](https://reactrouter.com/) — client-side routing
- [Tailwind CSS v4](https://tailwindcss.com/) — styling (via `@tailwindcss/vite`)
- [lucide-react](https://lucide.dev/) — icons
- [@fontsource/inter](https://fontsource.org/) — self-hosted Inter font
- [Oxlint](https://oxc.rs/) — linting

## Getting Started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build to dist/
npm run preview   # preview the production build locally
npm run lint       # run Oxlint
```

## Project Structure

```
src/
  components/    Reusable UI building blocks (Header, Footer, ImageCarousel, ProductCard, etc.)
  pages/         One file per route (Home, About, Services, Products, ProductDetail, Contact, NotFound)
  data/content.js  Single source of truth for all site copy: nav, company info, products,
                    framework steps, trust signals, and form options
  hooks/         Small reusable hooks (scroll-reveal, page title)
  index.css      Tailwind theme tokens and custom component classes
public/
  images/products/  Product photography used across hero banners and carousels
```

## Editing Content

Almost all site copy (product descriptions, contact details, framework steps, trust
signals) lives in `src/data/content.js`. Changing text there updates every page that
references it — there's no need to hunt through individual page components for most
copy changes.

Page-specific prose (hero headings, About page paragraphs, etc.) lives directly in the
corresponding file under `src/pages/`.

## Sharing a Local Preview

The site can be shared with a live public URL without deploying, using a
[Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/do-more-with-tunnels/trycloudflare/):

```bash
npm run dev
cloudflared tunnel --url http://localhost:5173 --protocol http2
```

`vite.config.js` already allows `*.trycloudflare.com` hosts. Note that free quick
tunnels are temporary and can expire; generate a new one if a shared link stops working.

## Deployment

The project includes a `vercel.json` for deploying to [Vercel](https://vercel.com/).
