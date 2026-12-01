import { describe, expect, it } from 'vitest'
import { isRetiredChunkError, shouldReloadForChunk } from '../router/index.js'

// A deploy retires the hashed chunks the loaded page knows about, and GitHub
// Pages answers the missing file with 404.html — HTML, which will not parse as
// a module. The router reloads instead of leaving a blank view, but only if it
// recognises the error, and each engine words it its own way.
describe('recognising a retired chunk', () => {
    it.each([
        ['Chrome', 'Failed to fetch dynamically imported module: https://example.com/assets/WorkView-abc.js'],
        ['Firefox', 'error loading dynamically imported module'],
        ['Safari', 'Importing a module script failed.']
    ])('matches how %s words it', (_engine, message) => {
        expect(isRetiredChunkError(new Error(message))).toBe(true)
    })

    it.each([
        ['a genuine app error', 'Cannot read properties of undefined'],
        ['a navigation guard rejection', 'Navigation aborted from "/" to "/work"'],
        ['an unrelated network failure', 'Failed to fetch']
    ])('leaves %s alone', (_label, message) => {
        expect(isRetiredChunkError(new Error(message))).toBe(false)
    })

    it('survives an error with no message at all', () => {
        expect(isRetiredChunkError(undefined)).toBe(false)
        expect(isRetiredChunkError({})).toBe(false)
    })
})

describe('deciding whether to reload', () => {
    const stale = new Error('Failed to fetch dynamically imported module: /assets/WorkView-abc.js')

    it('reloads the first time a target fails', () => {
        expect(shouldReloadForChunk(stale, '/work', null)).toBe(true)
    })

    // Without this the browser reloads, fails on the same missing chunk and
    // reloads again, forever, on a blank screen.
    it('refuses a second reload for the same target', () => {
        expect(shouldReloadForChunk(stale, '/work', '/work')).toBe(false)
    })

    it('still reloads for a different target after one failed', () => {
        expect(shouldReloadForChunk(stale, '/design', '/work')).toBe(true)
    })

    it('never reloads for an error that is not a retired chunk', () => {
        const other = new Error('Cannot read properties of undefined')

        expect(shouldReloadForChunk(other, '/work', null)).toBe(false)
    })
})
