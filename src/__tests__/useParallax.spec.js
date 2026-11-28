import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { defineComponent, h, ref } from 'vue'
import { useParallax } from '../composables/useParallax.js'

const Host = defineComponent({
    props: { options: { type: Object, default: () => ({}) } },
    setup(props) {
        const el = ref(null)
        useParallax(el, props.options)
        return () => h('div', { ref: el })
    }
})

let rafQueue = []
const flushFrames = () => {
    const queued = rafQueue
    rafQueue = []
    queued.forEach((cb) => cb())
}

const setWindow = ({ scrollY = 0, innerWidth = 1200 }) => {
    Object.defineProperty(window, 'scrollY', { value: scrollY, writable: true, configurable: true })
    Object.defineProperty(window, 'innerWidth', { value: innerWidth, writable: true, configurable: true })
}

const setReducedMotion = (reduced) => {
    window.matchMedia = vi.fn().mockReturnValue({ matches: reduced })
}

beforeEach(() => {
    rafQueue = []
    // Deferred rather than synchronous, so the "one frame at a time" guard is
    // exercised the way a real requestAnimationFrame would exercise it
    globalThis.requestAnimationFrame = (cb) => rafQueue.push(cb)
    globalThis.cancelAnimationFrame = vi.fn()
    setReducedMotion(false)
    setWindow({})
})

// Without this, a host from an earlier test is still mounted and still
// listening, so one scroll event reaches several schedulers at once
enableAutoUnmount(afterEach)

afterEach(() => {
    vi.restoreAllMocks()
})

// The CSSOM reserialises what the composable writes ("0" becomes "0px", a
// trailing zero is dropped), so assert on the distance rather than the string
const shiftOf = (wrapper) => {
    const transform = wrapper.element.style.transform
    if (!transform) return null

    const match = transform.match(/translate3d\(\s*0(?:px)?\s*,\s*(-?[\d.]+)px/)
    return match ? Number(match[1]) : null
}

describe('useParallax', () => {
    it('positions the element on mount', () => {
        setWindow({ scrollY: 200 })
        const wrapper = mount(Host)

        expect(shiftOf(wrapper)).toBe(20) // 200 * 0.1
    })

    it('does nothing under prefers-reduced-motion', () => {
        setReducedMotion(true)
        setWindow({ scrollY: 200 })
        const listen = vi.spyOn(window, 'addEventListener')

        const wrapper = mount(Host)

        expect(shiftOf(wrapper)).toBeNull()
        expect(listen).not.toHaveBeenCalledWith('scroll', expect.anything(), expect.anything())
    })

    it('follows the scroll position', () => {
        const wrapper = mount(Host)

        setWindow({ scrollY: 150 })
        window.dispatchEvent(new Event('scroll'))
        flushFrames()

        expect(shiftOf(wrapper)).toBe(15)
    })

    it('coalesces a burst of scroll events into a single frame', () => {
        mount(Host)

        window.dispatchEvent(new Event('scroll'))
        window.dispatchEvent(new Event('scroll'))
        window.dispatchEvent(new Event('scroll'))

        expect(rafQueue).toHaveLength(1)
    })

    it('clamps the shift so the element cannot drift far down the page', () => {
        const wrapper = mount(Host, { props: { options: { strength: 0.5, maxShift: 40 } } })

        setWindow({ scrollY: 5000 })
        window.dispatchEvent(new Event('scroll'))
        flushFrames()

        expect(shiftOf(wrapper)).toBe(40)
    })

    it('stays out of the way on narrow screens', () => {
        setWindow({ scrollY: 300, innerWidth: 480 })
        const wrapper = mount(Host)

        expect(shiftOf(wrapper)).toBeNull()
    })

    it('releases the element when the viewport narrows', async () => {
        setWindow({ scrollY: 300 })
        const wrapper = mount(Host)
        expect(shiftOf(wrapper)).not.toBeNull()

        setWindow({ scrollY: 300, innerWidth: 500 })
        window.dispatchEvent(new Event('resize'))
        flushFrames()

        expect(shiftOf(wrapper)).toBeNull()
    })

    it('stops listening once unmounted', () => {
        const wrapper = mount(Host)
        const unlisten = vi.spyOn(window, 'removeEventListener')

        wrapper.unmount()

        expect(unlisten).toHaveBeenCalledWith('scroll', expect.any(Function))
        expect(unlisten).toHaveBeenCalledWith('resize', expect.any(Function))
    })
})
