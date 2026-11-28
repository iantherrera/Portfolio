# Portfolio

[![Build & deploy](https://github.com/iantherrera/Portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/iantherrera/Portfolio/actions/workflows/deploy.yml)

The personal portfolio site of **Ian Herrera**, full-stack software engineer.

[iantherrera.github.io/Portfolio](https://iantherrera.github.io/Portfolio/)

---

## What it is

A small Vue 3 application: four routed sections, a work browser that filters
reactively, and a design gallery with a lightbox.

| Route | Contents |
| --- | --- |
| `/` | Intro, featured work, experience, stack, about |
| `/work` | Six case studies with filtering, plus personal projects |
| `/design` | Graphic design and illustration gallery |
| `/connect` | Email, LinkedIn, GitHub |

## Running it locally

Node 22 or newer.

```bash
npm install
npm run dev     # http://localhost:5173/Portfolio/
npm test        # 29 component and composable tests
npm run build   # production build into dist/
```

## How it is built

**Content** — every string on the site comes from `src/composables/useContent.js`,
so a view is only ever layout. Changing a case study or adding a project is a
one-file edit that no component has to know about.

**Filtering** — `useWorkFilter` owns the two pieces of state the work browser
runs on, a tag and a free-text query, and derives the tag list, the results and
whether anything is filtered from them. It lives outside the component so the
behaviour can be tested without mounting markup.

**Gallery** — `GalleryGrid` holds the selection, `LightBox` renders it. Each
thumbnail is a `<button>`, because it opens a dialog rather than navigating.
Opening moves focus to the close control; closing returns it to the thumbnail
that opened it; Escape and a click outside both dismiss.

**Routing** — `vue-router` in history mode, with lazily imported views and a
route guard that keeps the document title in step, since a single-page app does
not change it by itself.

**Styling** — one token layer in `src/assets/base.css` (colour, type, spacing,
shared `panel` / `chip` / `btn` primitives); everything else is scoped to its
component. No CSS framework.

## Tests

```bash
npm test
```

Vitest and Testing Library's Vue bindings against jsdom, covering the filter
composable, the work browser's interaction, the gallery's focus handling and
the header's menu behaviour. They run on every push and pull request.

## Deployment

GitHub Actions builds the site and publishes it to GitHub Pages on every push
to `main`; pull requests run the tests and build but do not deploy. The
repository's **Settings → Pages → Source** must be set to **GitHub Actions**.

Two details make a Vite SPA work under a repository subpath:

- `base: '/Portfolio/'` in `vite.config.js`, so built asset URLs resolve.
- GitHub Pages has no SPA rewrite, so the build writes `dist/404.html` as a copy
  of `index.html`. A direct link to `/Portfolio/work` is served that file with
  its URL intact and the router resolves the route — at the cost of an HTTP 404
  status on that first response.

## History

Originally built in 2022 as the capstone project for the **Code Louisville**
front-end web development program — hand-written HTML, CSS and vanilla
JavaScript — and rebuilt in 2026 around the engineering career that followed.

- `archive/capstone-2022` — the original capstone, untouched
- `refresh` — the same capstone design with current content, still zero-build

The original [project notes and wireframes](https://drive.google.com/file/d/1ZWJ9nSAYxI09EU6xMQwX4jmH5hyXAI-z/view?usp=sharing).
