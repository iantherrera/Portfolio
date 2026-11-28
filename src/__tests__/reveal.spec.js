import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// Each test imports the directive fresh, because it memoises one shared
// IntersectionObserver at module scope.
const loadDirective = async () => (await import('../directives/reveal.js')).reveal

let observed
let unobserved
let fireIntersection
let observerOptions

const installIntersectionObserver = () => {
    observed = []
    unobserved = []

    globalThis.IntersectionObserver = class {
        constructor(callback, options) {
            fireIntersection = callback
            observerOptions = options
        }

        observe(el) {
            observed.push(el)
        }

        unobserve(el) {
            unobserved.push(el)
        }
    }
}

const setReducedMotion = (reduced) => {
    window.matchMedia = vi.fn().mockReturnValue({ matches: reduced })
}

beforeEach(() => {
    vi.resetModules()
    installIntersectionObserver()
    setReducedMotion(false)
})

afterEach(() => {
    delete globalThis.IntersectionObserver
    delete window.matchMedia
})

describe('v-reveal', () => {
    it('hides the element and watches it when motion is allowed', async () => {
        const reveal = await loadDirective()
        const el = document.createElement('div')

        reveal.mounted(el, {})

        expect(el.classList.contains('reveal')).toBe(true)
        expect(observed).toEqual([el])
    })

    it('does nothing at all under prefers-reduced-motion', async () => {
        setReducedMotion(true)
        const reveal = await loadDirective()
        const el = document.createElement('div')

        reveal.mounted(el, {})

        // No hidden state and no observer: the content is simply there
        expect(el.classList.contains('reveal')).toBe(false)
        expect(observed).toEqual([])
    })

    it('leaves the element alone where IntersectionObserver is unavailable', async () => {
        delete globalThis.IntersectionObserver
        const reveal = await loadDirective()
        const el = document.createElement('div')

        expect(() => reveal.mounted(el, {})).not.toThrow()
        expect(el.classList.contains('reveal')).toBe(false)
    })

    it('reveals the element once it intersects, and stops watching it', async () => {
        const reveal = await loadDirective()
        const el = document.createElement('div')
        reveal.mounted(el, {})

        fireIntersection([{ target: el, isIntersecting: true }])

        expect(el.classList.contains('is-visible')).toBe(true)
        // Revealing is one-way; scrolling back up must not hide it again
        expect(unobserved).toEqual([el])
    })

    it('ignores an entry that is not intersecting yet', async () => {
        const reveal = await loadDirective()
        const el = document.createElement('div')
        reveal.mounted(el, {})

        fireIntersection([{ target: el, isIntersecting: false }])

        expect(el.classList.contains('is-visible')).toBe(false)
        expect(unobserved).toEqual([])
    })

    it('watches the whole viewport, with no dead band at the bottom', async () => {
        // A negative bottom rootMargin shrinks the root, which leaves elements
        // that are plainly on screen sitting at zero opacity. Any threshold
        // above zero does the same thing to a tall element at the fold.
        const reveal = await loadDirective()
        reveal.mounted(document.createElement('div'), {})

        expect(observerOptions.rootMargin).toBe('0px')
        expect(observerOptions.threshold).toBe(0)
    })

    it('applies a stagger delay when given one', async () => {
        const reveal = await loadDirective()
        const el = document.createElement('div')

        reveal.mounted(el, { value: 180 })

        expect(el.style.getPropertyValue('--reveal-delay')).toBe('180ms')
    })

    it('sets no delay property for a zero or missing value', async () => {
        const reveal = await loadDirective()
        const withZero = document.createElement('div')
        const without = document.createElement('div')

        reveal.mounted(withZero, { value: 0 })
        reveal.mounted(without, {})

        expect(withZero.style.getPropertyValue('--reveal-delay')).toBe('')
        expect(without.style.getPropertyValue('--reveal-delay')).toBe('')
    })

    it('stops watching an element that unmounts before it is seen', async () => {
        const reveal = await loadDirective()
        const el = document.createElement('div')
        reveal.mounted(el, {})

        reveal.unmounted(el)

        expect(unobserved).toEqual([el])
    })
})
