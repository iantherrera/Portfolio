import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import WorkBrowser from '../components/WorkBrowser.vue'

const sample = [
    {
        id: 'a',
        title: 'Minutes to seconds',
        org: 'Virtual Peaker',
        tags: ['Performance'],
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
    }
]

const mountBrowser = () => mount(WorkBrowser, { props: { work: sample } })

const titles = (wrapper) => wrapper.findAll('.results .title').map((node) => node.text())

describe('WorkBrowser', () => {
    it('renders every item before anything is filtered', () => {
        const wrapper = mountBrowser()

        expect(titles(wrapper)).toEqual(['Minutes to seconds', 'Payments that run exactly once'])
        expect(wrapper.find('.count').text()).toContain('2 of 2 shown')
    })

    it('filters down when a tag is chosen, and marks it pressed', async () => {
        const wrapper = mountBrowser()
        const paymentsTag = wrapper.findAll('.tag').find((button) => button.text() === 'Payments')

        await paymentsTag.trigger('click')

        expect(titles(wrapper)).toEqual(['Payments that run exactly once'])
        expect(paymentsTag.attributes('aria-pressed')).toBe('true')
        expect(wrapper.find('.count').text()).toContain('1 of 2 shown')
    })

    it('filters on typed text', async () => {
        const wrapper = mountBrowser()

        await wrapper.find('#work-search').setValue('idempotent')

        expect(titles(wrapper)).toEqual(['Payments that run exactly once'])
    })

    it('shows an empty state instead of a bare list when nothing matches', async () => {
        const wrapper = mountBrowser()

        await wrapper.find('#work-search').setValue('kubernetes')

        expect(wrapper.find('.results').exists()).toBe(false)
        expect(wrapper.find('.empty').text()).toContain('Nothing matches that')
    })

    it('restores everything from the empty state', async () => {
        const wrapper = mountBrowser()
        await wrapper.find('#work-search').setValue('kubernetes')

        await wrapper.find('.empty .clear').trigger('click')

        expect(titles(wrapper)).toHaveLength(2)
        expect(wrapper.find('#work-search').element.value).toBe('')
    })

    it('offers a clear control only while a filter is applied', async () => {
        const wrapper = mountBrowser()
        expect(wrapper.find('.count .clear').exists()).toBe(false)

        await wrapper.find('#work-search').setValue('payments')

        expect(wrapper.find('.count .clear').exists()).toBe(true)
    })

    it('staggers the cards it renders', () => {
        const wrapper = mountBrowser()
        const delays = wrapper.findAll('.results > li').map((li) => li.element.style.getPropertyValue('--card-delay'))

        expect(delays).toEqual(['0ms', '70ms'])
    })

    it('does not scroll-reveal its cards', () => {
        // Regression guard. These cards re-render on every filter change, so a
        // scroll-triggered reveal leaves any card below the fold holding its
        // space at zero opacity — the list looks half empty while the count
        // says it is full. Entrance belongs to the transition here.
        window.matchMedia = vi.fn().mockReturnValue({ matches: false })
        globalThis.IntersectionObserver = class {
            observe() { }
            unobserve() { }
        }

        try {
            const wrapper = mountBrowser()
            const revealed = wrapper.findAll('.results > li').filter((li) => li.classes().includes('reveal'))

            expect(revealed).toHaveLength(0)
        } finally {
            delete globalThis.IntersectionObserver
            delete window.matchMedia
        }
    })

    // The work page puts these cards straight under its h1 with no section
    // heading in between, so an h3 here skips a level for anyone navigating
    // the page by heading.
    it('titles the cards at a level below the page heading, not two', () => {
        const wrapper = mountBrowser()

        expect(wrapper.findAll('.results h2')).toHaveLength(2)
        expect(wrapper.findAll('.results h3')).toHaveLength(0)
    })
})
