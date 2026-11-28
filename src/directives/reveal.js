// v-reveal — fades an element up as it scrolls into view, after an optional
// delay in milliseconds: v-reveal="120".
//
// The hidden state is applied here rather than in the stylesheet, and skipped
// altogether under prefers-reduced-motion, so no content is left invisible by
// a script that never ran.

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
        // A negative rootMargin or a threshold above zero carves out a band at
        // the bottom of the viewport where content is on screen yet still hidden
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
