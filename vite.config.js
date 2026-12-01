import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { PAGE_META, SITE_URL } from './src/router/pageMeta.js'

// GitHub Pages has no SPA rewrite rule. 404.html covers any path at all, but it
// is served with a 404 status, which keeps the routes out of search results and
// breaks link previews. Giving each route a real index.html earns it a 200; the
// fallback stays for anything else.
const staticRoutes = () => ({
    name: 'static-routes',
    closeBundle() {
        const dist = resolve(process.cwd(), 'dist')
        const shell = readFileSync(resolve(dist, 'index.html'), 'utf8')
        copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))

        const home = PAGE_META.home
        for (const page of Object.values(PAGE_META)) {
            if (!page.path) continue
            // The shell carries the home title and description twice over, in
            // the document head and again in the og: tags. The base URL appears
            // twice as well, as og:url and as the canonical link — and the
            // trailing quote keeps the match off og:image, which starts the
            // same way.
            const html = shell
                .replaceAll(home.title, page.title)
                .replaceAll(home.description, page.description)
                .replaceAll(`${SITE_URL}"`, `${SITE_URL}${page.path}/"`)

            mkdirSync(resolve(dist, page.path), { recursive: true })
            writeFileSync(resolve(dist, page.path, 'index.html'), html)
        }

        // Nothing auto-discovers this: robots.txt is only honoured at a domain
        // root, which a project page does not own. It is here to be handed to
        // Search Console.
        const urls = Object.values(PAGE_META)
            .map((page) => `    <url><loc>${SITE_URL}${page.path}${page.path ? '/' : ''}</loc></url>`)
            .join('\n')
        writeFileSync(
            resolve(dist, 'sitemap.xml'),
            '<?xml version="1.0" encoding="UTF-8"?>\n' +
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
            `${urls}\n</urlset>\n`
        )
    }
})

export default defineConfig({
    // The site is served from a repository subpath, not a domain root
    base: '/Portfolio/',
    plugins: [vue(), staticRoutes()],
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: ['./src/__tests__/setup.js'],
        include: ['src/__tests__/**/*.spec.js']
    }
})
