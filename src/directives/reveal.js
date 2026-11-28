// v-reveal — fades an element up as it scrolls into view.
//
// Two deliberate choices keep this from hiding content it should not:
//
// 1. The hidden state is applied by JavaScript, never by the stylesheet. An
//    element is visible until this directive takes over, so a blocked or
//    failed script leaves a readable page rather than a blank one.
// 2. Under prefers-reduced-motion the directive does nothing at all — no
//    class, no observer — so the content is simply there.
//
// An optional numeric value staggers the reveal: v-reveal="120" waits 120ms.

const prefersReducedMotion = () =>
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

let observer = null

const getObserver = () => {
    if (observer) return observer

    observer = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue
                entry.target.classList.add('is-visible')
                // Revealing is one-way; scrolling back up should not re-hide it
                observer.unobserve(entry.target)
            }
        },
        // No negative rootMargin, and no threshold. Shrinking the root looks
        // tidier when scrolling, but it carves out a dead band at the bottom
        // of the viewport where an element is plainly on screen and still
        // sitting at zero opacity. Anything that touches the viewport reveals.
        { rootMargin: '0px', threshold: 0 }
    )

    return observer
}

export const reveal = {
    mounted(el, binding) {
        if (prefersReducedMotion()) return
        if (typeof IntersectionObserver === 'undefined') return

        const delay = Number(binding.value) || 0
        if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)

        el.classList.add('reveal')
        getObserver().observe(el)
    },

    unmounted(el) {
        observer?.unobserve(el)
    }
}
