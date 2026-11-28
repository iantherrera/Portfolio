import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
    { path: '/', name: 'home', component: HomeView, meta: { title: 'Ian Herrera — Software Engineer' } },
    {
        path: '/work',
        name: 'work',
        component: () => import('../views/WorkView.vue'),
        meta: { title: 'Work — Ian Herrera' }
    },
    {
        path: '/design',
        name: 'design',
        component: () => import('../views/DesignView.vue'),
        meta: { title: 'Design — Ian Herrera' }
    },
    {
        path: '/connect',
        name: 'connect',
        component: () => import('../views/ConnectView.vue'),
        meta: { title: 'Connect — Ian Herrera' }
    },
    // Anything else is a mistyped or stale link rather than a page
    { path: '/:pathMatch(.*)*', redirect: { name: 'home' } }
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) return savedPosition

        // CSS scroll-behavior does not govern a scroll the router performs, so
        // prefers-reduced-motion has to be honoured here as well
        if (to.hash) {
            const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
            return { el: to.hash, behavior: smooth ? 'smooth' : 'auto' }
        }

        return { top: 0 }
    }
})

// A single-page app does not change the title by itself, and the title is what
// a browser tab, a bookmark and a shared link all show
router.afterEach((to) => {
    document.title = to.meta.title ?? 'Ian Herrera — Software Engineer'
})

export default router
