import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import SiteHeader from '../components/SiteHeader.vue'

const blank = { template: '<div />' }

const buildRouter = () =>
    createRouter({
        history: createMemoryHistory(),
        routes: [
            { path: '/', name: 'home', component: blank },
            { path: '/work', name: 'work', component: blank },
            { path: '/design', name: 'design', component: blank },
            { path: '/connect', name: 'connect', component: blank }
        ]
    })

const mountHeader = async () => {
    const router = buildRouter()
    router.push('/')
    await router.isReady()

    const wrapper = mount(SiteHeader, { global: { plugins: [router] } })
    return { wrapper, router }
}

describe('SiteHeader', () => {
    it('renders a link for every section', async () => {
        const { wrapper } = await mountHeader()

        expect(wrapper.findAll('.nav-link').map((link) => link.text())).toEqual([
            'About',
            'Work',
            'Design',
            'Connect'
        ])
    })

    it('starts closed and reports it on the toggle', async () => {
        const { wrapper } = await mountHeader()

        expect(wrapper.find('.toggle').attributes('aria-expanded')).toBe('false')
        expect(wrapper.find('.nav').classes()).not.toContain('is-open')
    })

    it('opens and closes on the toggle', async () => {
        const { wrapper } = await mountHeader()
        const toggle = wrapper.find('.toggle')

        await toggle.trigger('click')
        expect(toggle.attributes('aria-expanded')).toBe('true')
        expect(wrapper.find('.nav').classes()).toContain('is-open')

        await toggle.trigger('click')
        expect(toggle.attributes('aria-expanded')).toBe('false')
    })

    it('closes itself once navigation happens, so the menu does not cover the new page', async () => {
        const { wrapper, router } = await mountHeader()
        await wrapper.find('.toggle').trigger('click')
        expect(wrapper.find('.toggle').attributes('aria-expanded')).toBe('true')

        await router.push('/work')
        await wrapper.vm.$nextTick()

        expect(wrapper.find('.toggle').attributes('aria-expanded')).toBe('false')
    })
})
