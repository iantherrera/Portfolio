import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { PAGE_META } from './pageMeta.js'

const routes = [
    { path: '/', name: 'home', component: HomeView, meta: { title: PAGE_META.home.title } },
    {
        path: '/work',
        name: 'work',
        component: () => import('../views/WorkView.vue'),
        meta: { title: PAGE_META.work.title }
    },
    {
        path: '/design',
        name: 'design',
        component: () => import('../views/DesignView.vue'),
        meta: { title: PAGE_META.design.title }
    },
    {
        path: '/connect',
        name: 'connect',
        component: () => import('../views/ConnectView.vue'),
        meta: { title: PAGE_META.connect.title }
    },
    { path: '/:pathMatch(.*)*', redirect: { name: 'home' } }
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) return savedPosition

        // CSS scroll-behavior does not govern a scroll the router performs
        if (to.hash) {
            const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
            return { el: to.hash, behavior: smooth ? 'smooth' : 'auto' }
        }

        return { top: 0 }
    }
})

// A single-page app does not change the document title by itself
router.afterEach((to) => {
    document.title = to.meta.title ?? PAGE_META.home.title
})

// Views are imported lazily and their filenames carry a content hash, so a
// deploy retires the chunks the currently loaded page knows about. A visitor
// holding that page — index.html is cached for ten minutes — asks for a chunk
// that is gone, and Pages answers with 404.html, which is HTML and will not
// parse as a module. Navigation would otherwise abort with a blank view, so
// reload at the target instead: that fetches the new index.html and its
// current chunks.
// Each engine words this differently, which is the fragile part, so it is
// exported and pinned by a test rather than left to be discovered in the wild.
export const isRetiredChunkError = (error) =>
    /dynamically imported module|Importing a module script failed/i.test(error?.message ?? '')

router.onError((error, to) => {
    if (isRetiredChunkError(error)) {
        window.location.assign(to.fullPath)
    }
})

export default router
