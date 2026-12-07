import { nextTick } from 'vue'
import { createRouter, createWebHistory, START_LOCATION } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { PAGE_META } from './pageMeta.js'

// The route <Transition mode="out-in"> keeps the outgoing view mounted for the
// whole leave phase, so one tick after the route changes — which is when the
// router asks for the scroll position — the document is still as tall as the
// page being left. window.scrollTo clamps to that height, which quietly drops
// a restored position: all of it when the old page was shorter than the
// viewport, part of it when it was only somewhat shorter. So wait for the room
// to exist. A position at the very top needs none.
export const hasScrollRoom = (top) =>
    top <= 0 || document.documentElement.scrollHeight - window.innerHeight >= top

// Capped because the room may never appear: a window resized smaller since the
// position was saved, or a page that is genuinely shorter than it was. Half a
// second of frames, then restore what the document will take — a clamped
// position beats hanging on a promise the router is still waiting for.
const ROOM_FRAME_BUDGET = 30

export const waitForScrollRoom = (top, frames = ROOM_FRAME_BUDGET) =>
    new Promise((resolve) => {
        const tick = (left) => {
            if (hasScrollRoom(top) || left <= 0) resolve()
            else requestAnimationFrame(() => tick(left - 1))
        }

        tick(frames)
    })

// to.hash points into the view being navigated TO, which out-in has not
// mounted yet — the same wait as the height above, for the same reason.
const findTarget = (hash) => {
    try {
        return document.querySelector(hash)
    } catch {
        // An id that is not a valid selector is a content bug, not a user path
        return null
    }
}

// Clearance for the sticky header. scroll-margin-top cannot provide it: that
// governs scrollIntoView and the browser's own fragment jump, not the
// window.scrollTo the router performs.
export const HEADER_CLEARANCE = 88

// Laid-out position, which is deliberately not getBoundingClientRect: the cards
// arrive under a TransitionGroup whose enter state is translateY(20px)
// scale(.985), and a rect measured mid-transition aims the scroll 23px low.
// offsetTop does not see transforms.
export const documentTop = (el) => {
    let node = el
    let top = 0

    while (node) {
        top += node.offsetTop
        node = node.offsetParent
    }

    return top
}

export const waitForElement = (hash, frames = ROOM_FRAME_BUDGET) =>
    new Promise((resolve) => {
        const tick = (left) => {
            if (findTarget(hash) || left <= 0) resolve(findTarget(hash))
            else requestAnimationFrame(() => tick(left - 1))
        }

        tick(frames)
    })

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
        if (savedPosition) return waitForScrollRoom(savedPosition.top).then(() => savedPosition)

        // An anchor link owns both the scroll and the focus: sending focus to
        // the top instead would strand a keyboard user above the card the link
        // promised to take them to.
        if (to.hash) {
            // CSS scroll-behavior does not govern a scroll the router performs
            const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches

            return waitForElement(to.hash).then((target) => {
                if (!target) return { top: 0 }

                target.focus({ preventScroll: true })

                return {
                    top: Math.max(0, documentTop(target) - HEADER_CLEARANCE),
                    behavior: smooth ? 'smooth' : 'auto'
                }
            })
        }

        // A route change moves no focus on its own: it stays on the nav link, so
        // a screen reader is never told the page changed and Tab resumes from
        // the previous page's position. main already carries tabindex="-1" for
        // the skip link, and preventScroll leaves the scrolling to the return
        // value below. Not on the first render, where nothing has navigated.
        //
        // This lives here rather than in afterEach because savedPosition is the
        // only dependable signal for back and forward, and the branch above has
        // already taken those: returning to a position means returning the
        // reader to where they were, which sending focus to the top would undo.
        // A popstate listener cannot stand in — vue-router registers its own
        // when this router is created, so it runs first and the flag read here
        // would always be one navigation stale.
        if (from !== START_LOCATION) {
            nextTick(() => document.getElementById('main')?.focus({ preventScroll: true }))
        }

        return { top: 0 }
    }
})

const RELOAD_MARKER = 'portfolio:chunk-reload'

// sessionStorage throws in a private window with site data blocked, and the
// recovery below must not depend on it being available.
const readMarker = () => {
    try {
        return sessionStorage.getItem(RELOAD_MARKER)
    } catch {
        return null
    }
}

const writeMarker = (value) => {
    try {
        if (value === null) sessionStorage.removeItem(RELOAD_MARKER)
        else sessionStorage.setItem(RELOAD_MARKER, value)
    } catch {
        // The one-attempt guard goes with it: a target that keeps failing
        // reloads on every attempt rather than once. That takes a deploy
        // genuinely missing the chunk, which is already broken, and
        // swallowing the throw keeps the ordinary recovery working.
    }
}

router.afterEach((to) => {
    // A single-page app does not change the document title by itself
    document.title = to.meta.title ?? PAGE_META.home.title

    // Arriving proves the chunks resolved. A failed navigation never reaches
    // afterEach, so clearing here cannot undo the guard mid-recovery.
    writeMarker(null)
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

// One attempt per target. A second failure for the same path is not a stale
// page but a deploy genuinely missing that chunk, and reloading again would
// loop forever on a blank screen.
export const shouldReloadForChunk = (error, fullPath, lastAttempt) =>
    isRetiredChunkError(error) && lastAttempt !== fullPath

router.onError((error, to) => {
    if (!shouldReloadForChunk(error, to.fullPath, readMarker())) return

    writeMarker(to.fullPath)
    window.location.assign(to.fullPath)
})

export default router
