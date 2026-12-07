import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { hasScrollRoom, waitForElement, waitForScrollRoom } from '../router/index.js'

// The route <Transition mode="out-in"> holds the outgoing view in the DOM for
// the whole leave phase, so the document is still the height of the page being
// left when the router asks where to scroll. Restoring a position against that
// height clamps it away — the bug this pins is Back landing at 0 instead of
// 1200 because the page left behind was shorter than the viewport.
const setDocument = ({ scrollHeight, innerHeight = 900 }) => {
    Object.defineProperty(document.documentElement, 'scrollHeight', {
        value: scrollHeight,
        writable: true,
        configurable: true
    })
    Object.defineProperty(window, 'innerHeight', {
        value: innerHeight,
        writable: true,
        configurable: true
    })
}

let rafQueue = []
const flushFrames = (count = 1) => {
    for (let i = 0; i < count; i += 1) {
        const queued = rafQueue
        rafQueue = []
        queued.forEach((cb) => cb())
    }
}

beforeEach(() => {
    rafQueue = []
    // Deferred rather than synchronous, so a wait that spans frames is
    // exercised the way a real requestAnimationFrame would exercise it
    globalThis.requestAnimationFrame = (cb) => rafQueue.push(cb)
})

afterEach(() => {
    vi.restoreAllMocks()
})

describe('knowing whether the document can hold a position', () => {
    it('finds room when the document is taller than the viewport by enough', () => {
        setDocument({ scrollHeight: 3400 })

        expect(hasScrollRoom(1200)).toBe(true)
    })

    // 883px of document in an 883px viewport scrolls nowhere, which is how a
    // restore to 1200 ended up at 0 rather than merely short
    it('finds none when the page being left filled the viewport exactly', () => {
        setDocument({ scrollHeight: 883, innerHeight: 883 })

        expect(hasScrollRoom(1200)).toBe(false)
    })

    it('finds none when there is some room but not enough', () => {
        setDocument({ scrollHeight: 1600 })

        expect(hasScrollRoom(1200)).toBe(false)
    })

    it('counts a position exactly at the bottom as reachable', () => {
        setDocument({ scrollHeight: 2100 })

        expect(hasScrollRoom(1200)).toBe(true)
    })

    // Otherwise every restore to the top of a page shorter than the viewport
    // would burn the whole frame budget waiting for room it does not need
    it('needs no room at all for the top of the document', () => {
        setDocument({ scrollHeight: 400 })

        expect(hasScrollRoom(0)).toBe(true)
    })
})

describe('waiting for the room to appear', () => {
    it('resolves without waiting a frame when the room is already there', async () => {
        setDocument({ scrollHeight: 3400 })

        await expect(waitForScrollRoom(1200)).resolves.toBeUndefined()
        expect(rafQueue).toHaveLength(0)
    })

    it('waits while the outgoing page is still mounted, then resolves', async () => {
        setDocument({ scrollHeight: 883, innerHeight: 883 })
        let resolved = false
        const waiting = waitForScrollRoom(1200).then(() => { resolved = true })

        flushFrames(3)
        await Promise.resolve()
        expect(resolved).toBe(false)

        // The incoming view mounts and the document grows to its real height
        setDocument({ scrollHeight: 3400, innerHeight: 883 })
        flushFrames()

        await expect(waiting).resolves.toBeUndefined()
        expect(resolved).toBe(true)
    })

    // A window resized smaller since the position was saved never grows the
    // room back, and the router is waiting on this promise to scroll at all
    it('gives up after the frame budget rather than waiting forever', async () => {
        setDocument({ scrollHeight: 1000 })
        let resolved = false
        const waiting = waitForScrollRoom(5000, 3).then(() => { resolved = true })

        flushFrames(2)
        await Promise.resolve()
        expect(resolved).toBe(false)

        flushFrames(2)

        await expect(waiting).resolves.toBeUndefined()
    })
})

// The home page links each preview card to #<id> on the work page. The target
// lives in the view being navigated to, which out-in has not mounted yet, so
// returning { el } straight away finds nothing and the router scrolls nowhere.
describe('waiting for an anchor target', () => {
    afterEach(() => { document.body.innerHTML = '' })

    const addCard = (id) => {
        const el = document.createElement('article')
        el.id = id
        document.body.appendChild(el)
        return el
    }

    it('resolves at once with a target that is already mounted', async () => {
        const card = addCard('performance')

        await expect(waitForElement('#performance')).resolves.toBe(card)
        expect(rafQueue).toHaveLength(0)
    })

    it('waits for the incoming view to mount, then hands back the target', async () => {
        let resolved = null
        const waiting = waitForElement('#performance').then((el) => { resolved = el })

        flushFrames(3)
        await Promise.resolve()
        expect(resolved).toBe(null)

        const card = addCard('performance')
        flushFrames()

        await waiting
        expect(resolved).toBe(card)
    })

    // Better a scroll that does not happen than a promise the router waits on
    it('gives up after the frame budget, with nothing to focus', async () => {
        const waiting = waitForElement('#never-mounted', 3)

        flushFrames(4)

        await expect(waiting).resolves.toBe(null)
    })

    // querySelector throws on a malformed selector, inside a promise nobody
    // catches; an id that cannot be queried is a content bug, not a crash
    it('treats an unqueryable hash as simply absent', async () => {
        const waiting = waitForElement('#2-leading-digit', 2)

        flushFrames(3)

        await expect(waiting).resolves.toBe(null)
    })
})
