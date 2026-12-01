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
| `/work` | Seven case studies with filtering, plus personal projects |
| `/design` | Graphic design and illustration gallery |
| `/connect` | Email, LinkedIn, GitHub |

## Running it locally

Node 22 or newer.

```bash
npm install
npm run dev     # http://localhost:5173/Portfolio/
npm test        # component and composable tests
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
Opening moves focus to the close control and locks the page behind it, paying
back the scrollbar width as padding so nothing shifts sideways; Tab is trapped
inside, because `aria-modal` promises the rest of the page is unavailable;
closing returns focus to the thumbnail that opened it. Escape and a click
outside both dismiss.

**Motion** — `v-reveal` (`src/directives/reveal.js`) fades elements up as they
scroll in, staggered within a group, and `useParallax` drifts the hero portrait
against the scroll. Two rules keep it honest. The hidden state is applied by
JavaScript and never by the stylesheet, so a blocked script leaves a readable
page rather than a blank one. And `prefers-reduced-motion` disables the lot —
including the *delays*, since the usual global reset collapses duration but not
delay, which would otherwise hold an element at its invisible first frame.

The work list is the exception: it re-renders whenever the filter changes, so
its entrance belongs to a `TransitionGroup` rather than to the scroll. A
scroll-triggered reveal there left cards below the fold holding their space at
zero opacity — a list that looked half empty while the counter said it was
full.

**Routing** — `vue-router` in history mode, with lazily imported views and a
route guard that keeps the document title in step, since a single-page app does
not change it by itself. Restoring the scroll position on Back waits for the
document to be tall enough to hold it: the route `<Transition>` keeps the
outgoing view mounted for its whole leave phase, so at the moment the router
asks where to scroll the page is still the height of the one being left, and
`scrollTo` clamps the position away against it.

**Styling** — one token layer in `src/assets/base.css` (colour, type, spacing,
shared `panel` / `chip` / `btn` primitives); everything else is scoped to its
component. No CSS framework.

**Images** — the published JPEGs are saved at quality 84, the portrait at 88,
progressive and stripped of metadata; re-encoding also took the GPS coordinates
the phone had written into the headshot. `public/images/share-card.jpg` is the
one generated asset: `tools/make-share-card.py` builds it from the same palette
the stylesheet uses, at the 1200×630 that `summary_large_image` crops to, so a
shared link stops cutting into a face. Rerun it when the headshot, the role or
the headline changes — it needs Python with Pillow, and the faces it asks for
are the ones Windows and Office install, so elsewhere it stops and names them
rather than quietly substituting something that would not match the résumé.

## Tests

```bash
npm test
```

Vitest and @vue/test-utils against jsdom, covering the filter composable, the
work browser's interaction and staggering, the gallery's focus handling, the
lightbox's focus trap and scroll lock, the reveal directive, the parallax
composable, the header's menu behaviour, the new-tab announcement on external
links, and the per-route page metadata the build depends on. Several are regression guards for faults that only showed up
against a running browser, and they name the fault in a comment so the next
person knows what they are protecting. They run on every push and pull
request.

## Deployment

GitHub Actions builds the site and publishes it to GitHub Pages on every push
to `main`; pull requests run the tests and build but do not deploy. The
repository's **Settings → Pages → Source** must be set to **GitHub Actions**.

Two details make a Vite SPA work under a repository subpath:

- `base: '/Portfolio/'` in `vite.config.js`, so built asset URLs resolve.
- GitHub Pages has no SPA rewrite. The build writes `dist/404.html` as a copy of
  `index.html`, which lets the router resolve any deep link — but that file is
  served with a 404 status, which keeps the routes out of search results and
  breaks link previews. So the build also writes a real `index.html` into a
  directory per route, each carrying that page's own title and description from
  `src/router/pageMeta.js`. Those get a 200; the fallback covers everything else.
  `pageMeta.js` is the single source the router reads too, and a test fails if a
  route is ever added without an entry. The same pass sets each page's canonical
  link — `/work` redirects to `/work/`, and the fallback answers at any path, so
  without one there are several URLs for the same page — and writes
  `sitemap.xml`. Nothing auto-discovers that file, since `robots.txt` counts only
  at a domain root, which a project page does not own; it is there to be handed
  to Search Console.

## History

Originally built in 2022 as the capstone project for the **Code Louisville**
front-end web development program — hand-written HTML, CSS and vanilla
JavaScript — and rebuilt in 2026 around the engineering career that followed.

The original capstone is preserved, untouched, on `archive/capstone-2022`.

The original [project notes and wireframes](https://drive.google.com/file/d/1ZWJ9nSAYxI09EU6xMQwX4jmH5hyXAI-z/view?usp=sharing).
