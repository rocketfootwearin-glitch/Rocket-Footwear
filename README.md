# Rocket Footwear — React + Vite

The Rocket Footwear website rebuilt as a React app with Vite, React Router and three.js.
Same design, same pages, same behaviour as the original HTML site.

## Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm run dev       # development server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## Project structure

```
index.html                  HTML shell (Vite entry)
public/
  img/                      logo.png and product photos ds-001.jpg … ds-021.jpg (no ds-014)
  _redirects                Netlify: send every URL to the app
vercel.json                 Vercel: send every URL to the app
src/
  main.jsx                  Starts the app, loads styles, decides whether the logo intro plays
  App.jsx                   Routes: / , /collection , /about , /contact , 404
  ready.js                  Logo-intro and "ready" (animate-in) helpers
  data/
    products.js             Products, colours, sizes, filters
    site.js                 WhatsApp / phone number, contact person, link helpers
  hooks/
    usePageMeta.js          Page title + meta description
    useReveal.js            Fade-in on scroll for .reveal elements
  components/
    Layout.jsx              Nav + page + footer + WhatsApp button, scroll reset
    Nav.jsx, Footer.jsx, WhatsAppButton.jsx, ContactBand.jsx
    Intro.jsx               Logo intro that glides into the nav (Home, once per session)
    HeroScene.jsx           three.js orb and orbits in the hero
    ScrubText.jsx           Statement that lights up word by word on scroll
    ProductCard.jsx, ProductDialog.jsx
  pages/
    Home.jsx, Collection.jsx, About.jsx, Contact.jsx, NotFound.jsx
  styles/
    style.css               All styling. Brand colours in :root at the top.
    fonts.css               Poppins (files in src/assets/fonts)
```

## Common edits

| Change | Where |
| --- | --- |
| Add or change a product | `src/data/products.js` (+ photo in `public/img/ds-XXX.jpg`) |
| WhatsApp / phone number | `src/data/site.js` |
| Colours | `src/styles/style.css`, `:root` block |
| Replay the logo intro | Open the home page with `?intro=1` |

## Links

Old `.html` addresses map to clean routes:
`index.html → /`, `collection.html → /collection`, `about.html → /about`, `contact.html → /contact`.
Collection filters work from the URL: `/collection?f=m` (gents), `w` (ladies), `k` (kids), `a` (acupressure), `e` (embossed).

## Deploy

Run `npm run build` and upload the `dist/` folder to Netlify, Vercel, Cloudflare Pages or any static host.
Because this is a single-page app, the host must serve `index.html` for every route —
`public/_redirects` (Netlify / Cloudflare Pages) and `vercel.json` (Vercel) already handle this.
To host in a sub-folder, set `base: "/your-folder/"` in `vite.config.js`.
