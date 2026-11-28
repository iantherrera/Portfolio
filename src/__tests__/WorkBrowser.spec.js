import { describe, expect, it } from 'vitest'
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

const titles = (wrapper) => wrapper.findAll('.results h3').map((node) => node.text())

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
})
