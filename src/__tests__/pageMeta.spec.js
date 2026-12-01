import { describe, expect, it } from 'vitest'
import router from '../router/index.js'
import { PAGE_META, SITE_URL } from '../router/pageMeta.js'

// The build reads PAGE_META to write each route's static HTML. A route added
// to the router without an entry here would still work in the app but would be
// served as a 404 with the wrong title, which is exactly the bug this replaced.
const routable = router.getRoutes().filter((route) => route.components)

describe('page metadata', () => {
    it('covers every routable path', () => {
        const paths = routable.map((route) => route.path).sort()
        const covered = Object.values(PAGE_META).map((page) => `/${page.path}`).sort()

        expect(paths).toEqual(covered)
    })

    it('gives the router the same title the build writes', () => {
        for (const page of Object.values(PAGE_META)) {
            const route = routable.find((r) => r.path === `/${page.path}`)

            expect(route.meta.title).toBe(page.title)
        }
    })

    it('keeps every description within the length search results show', () => {
        for (const page of Object.values(PAGE_META)) {
            expect(page.description.length).toBeLessThanOrEqual(160)
        }
    })

    it('points the canonical url at the deployed base', () => {
        expect(SITE_URL).toBe('https://iantherrera.github.io/Portfolio/')
        expect(SITE_URL.endsWith('/')).toBe(true)
    })
})
