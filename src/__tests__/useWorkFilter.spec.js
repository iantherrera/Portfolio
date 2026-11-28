import { describe, expect, it } from 'vitest'
import { useWorkFilter } from '../composables/useWorkFilter.js'

const sample = [
    {
        id: 'a',
        title: 'Minutes to seconds',
        org: 'Virtual Peaker',
        tags: ['Performance', 'Back end'],
        problem: 'Tables took minutes to load',
        approach: 'Pagination and query work',
        result: 'Seconds instead',
        stack: ['MySQL']
    },
    {
        id: 'b',
        title: 'Payments that run exactly once',
        org: 'Virtual Peaker',
        tags: ['Payments'],
        problem: 'Retries could double-pay',
        approach: 'Made processing idempotent',
        result: 'Safe to re-run',
        stack: ['Tango']
    },
    {
        id: 'c',
        title: 'Cars as grid resources',
        org: 'Virtual Peaker',
        tags: ['Integrations'],
        problem: 'Vehicles were unreachable',
        approach: 'Built vendor integrations',
        result: 'Vehicles enrolled at signup',
        stack: ['Tesla API']
    }
]

describe('useWorkFilter', () => {
    it('starts on All, showing everything', () => {
        const { activeTag, results } = useWorkFilter(sample)

        expect(activeTag.value).toBe('All')
        expect(results.value).toHaveLength(3)
    })

    it('offers All plus each tag that appears, without duplicates', () => {
        const { tags } = useWorkFilter(sample)

        expect(tags.value).toEqual(['All', 'Performance', 'Back end', 'Payments', 'Integrations'])
    })

    it('narrows to the items carrying the active tag', () => {
        const { activeTag, results } = useWorkFilter(sample)

        activeTag.value = 'Payments'

        expect(results.value.map((item) => item.id)).toEqual(['b'])
    })

    it('searches the body text, not just the title', () => {
        const { query, results } = useWorkFilter(sample)

        query.value = 'idempotent'

        expect(results.value.map((item) => item.id)).toEqual(['b'])
    })

    it('searches the stack, so a technology name finds its project', () => {
        const { query, results } = useWorkFilter(sample)

        query.value = 'tesla'

        expect(results.value.map((item) => item.id)).toEqual(['c'])
    })

    it('applies tag and query together rather than either alone', () => {
        const { activeTag, query, results } = useWorkFilter(sample)

        activeTag.value = 'Payments'
        query.value = 'minutes'

        expect(results.value).toHaveLength(0)
    })

    it('ignores case and surrounding whitespace in the query', () => {
        const { query, results } = useWorkFilter(sample)

        query.value = '   IDEMPOTENT  '

        expect(results.value.map((item) => item.id)).toEqual(['b'])
    })

    it('reports whether a filter is active, and clears both at once', () => {
        const { activeTag, query, isFiltered, reset, results } = useWorkFilter(sample)

        expect(isFiltered.value).toBe(false)

        activeTag.value = 'Performance'
        query.value = 'tables'
        expect(isFiltered.value).toBe(true)

        reset()
        expect(isFiltered.value).toBe(false)
        expect(activeTag.value).toBe('All')
        expect(query.value).toBe('')
        expect(results.value).toHaveLength(3)
    })
})
