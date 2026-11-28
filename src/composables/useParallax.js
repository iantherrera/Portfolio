import { onBeforeUnmount, onMounted } from 'vue'

// The target must not also carry a CSS animation that sets transform: fill-mode
// "both" keeps reapplying the animation's final frame, which silently beats the
// inline style written here.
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
