# ⚡ PowerKit

A documentation and component-library website for **Microsoft Power Apps** reusable YAML components — browse, preview, copy the YAML, download assets. Built like shadcn/ui docs, designed to scale to thousands of components.

## Stack

React 19 · Vite · Redux Toolkit (UI state only) · React Router v7 · TailwindCSS (semantic tokens) · Framer Motion · Axios · Fuse.js · React Syntax Highlighter · React Helmet Async · Lucide icons.

## Getting started

```bash
npm install --legacy-peer-deps   # react-helmet-async peer range predates React 19
npm run dev                      # http://localhost:5173
npm run build                    # production build to dist/
```

## Architecture

```
src/
  app/           App shell + Redux store (theme, search, filters, favorites, ui)
  routes/        Router with route-level code splitting
  layouts/       RootLayout (navbar, animated outlet, footer, toasts, ⌘K palette)
  pages/         Home · Components · ComponentDetails · Documentation · About · NotFound
  components/    common/ layout/ cards/ buttons/ inputs/ search/ preview/ code/ download/ breadcrumb/ filters/
  hooks/         useCatalog, useComponentDetails, useCopyToClipboard, useRecentlyViewed, …
  services/      httpClient (axios), contentService (all content I/O), searchService (Fuse)
  utils/         copyToClipboard, downloadAsset, formatDate, storage, markdown, cn
  constants/     routes, categories, navigation, config
  features/      Redux slices, one folder per feature
public/content/  index.json + components/<id>/{metadata.json, code.yaml, README.md, preview.svg, assets.zip}
```

**Content is data, not code.** The app loads only `content/index.json` up front; a component's metadata, YAML, README and preview are fetched lazily when its page opens, and cached per session. No YAML is ever imported into the bundle or stored in Redux.

**Swappable backend.** Every byte of content flows through `src/services/contentService.js`. Point `CONTENT_BASE_URL` (src/constants/config.js) at Supabase/Firebase/R2/S3 and the UI never changes.

## Adding a component

1. Create `public/content/components/<id>/` with `metadata.json`, `code.yaml`, `README.md`, `preview.svg`, `assets.zip`.
2. Add a summary entry (id, title, category, description, tags, version, updated, popularity, preview) to `public/content/index.json`.

That's it — search, filters, related components, and the detail page pick it up automatically.

## Deploying

This is an SPA — configure your host to rewrite all paths to `/index.html` (e.g. Netlify `/* /index.html 200`, or `try_files $uri /index.html` on nginx).
