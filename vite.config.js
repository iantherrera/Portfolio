import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'

// GitHub Pages has no SPA rewrite rule: it serves 404.html for any path it does
// not recognise as a file. Shipping an identical copy of index.html under that
// name lets the router resolve deep links like /Portfolio/work itself.
const spaFallback = () => ({
    name: 'spa-fallback-404',
    closeBundle() {
        const dist = resolve(process.cwd(), 'dist')
        copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))
    }
})

export default defineConfig({
    // The site is served from a repository subpath, not a domain root
    base: '/Portfolio/',
    plugins: [vue(), spaFallback()],
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: ['./src/__tests__/setup.js'],
        include: ['src/__tests__/**/*.spec.js']
    }
})
