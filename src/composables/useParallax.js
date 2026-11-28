import { onBeforeUnmount, onMounted } from 'vue'

// Drifts an element against the page as it scrolls, so the hero has a little
// depth rather than moving as one flat sheet.
//
// Notes on the choices here:
//
// - Scroll handlers are the usual source of jank, so the listener is passive
//   and never does more than schedule a single animation frame.
// - Only transform is touched, which the compositor can handle without
//   laying the page out again.
// - It is off under prefers-reduced-motion, and off on narrow screens where
//   the element is small and the effect would only be noise.
//
// The target must not also carry a CSS animation that sets transform: an
// animation with fill-mode "both" keeps applying its final frame afterwards
// and would quietly win over the inline style written here.
export function useParallax(elementRef, options = {}) {
    const { strength = 0.1, maxShift = 40, minWidth = 880 } = options

    let frame = null

    const prefersReducedMotion = () =>
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

    const apply = () => {
        frame = null

        const el = elementRef.value
        if (!el) return

        if (window.innerWidth < minWidth) {
            el.style.transform = ''
            return
        }

        const raw = window.scrollY * strength
        const shift = Math.max(-maxShift, Math.min(maxShift, raw))
        el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`
    }

    const schedule = () => {
        if (frame !== null) return
        frame = requestAnimationFrame(apply)
    }

    onMounted(() => {
        if (prefersReducedMotion()) return

        apply()
        window.addEventListener('scroll', schedule, { passive: true })
        window.addEventListener('resize', schedule, { passive: true })
    })

    onBeforeUnmount(() => {
        if (frame !== null) cancelAnimationFrame(frame)
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('resize', schedule)
    })
}
