import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import HeroPanel from '../components/HeroPanel.vue'
import SiteFooter from '../components/SiteFooter.vue'
import ProjectCard from '../components/ProjectCard.vue'
import ConnectView from '../views/ConnectView.vue'
import { useContent } from '../composables/useContent.js'

const { projects } = useContent()

// What a screen reader would read out: an aria-label wins, otherwise the text.
const accessibleName = (link) => link.attributes('aria-label') ?? link.text()

const externalLinks = (wrapper) => wrapper.findAll('a[target="_blank"]')

const stubs = { RouterLink: { template: '<a><slot /></a>' } }

describe('links that open a new tab', () => {
    const cases = [
        ['HeroPanel', () => mount(HeroPanel, { global: { stubs } })],
        ['SiteFooter', () => mount(SiteFooter)],
        ['ProjectCard', () => mount(ProjectCard, { props: { project: projects[0] } })],
        ['ConnectView', () => mount(ConnectView)]
    ]

    it.each(cases)('%s announces it on every one', (_name, build) => {
        const links = externalLinks(build())

        expect(links.length).toBeGreaterThan(0)
        for (const link of links) {
            expect(accessibleName(link)).toContain('opens in a new tab')
        }
    })

    it('leaves same-tab links alone', () => {
        const wrapper = mount(ConnectView)
        const email = wrapper.findAll('a').find((a) => a.attributes('href')?.startsWith('mailto:'))

        expect(email.attributes('target')).toBeUndefined()
        expect(accessibleName(email)).not.toContain('opens in a new tab')
    })

    it('pairs every new-tab link with rel="noopener"', () => {
        for (const [, build] of cases) {
            for (const link of externalLinks(build())) {
                expect(link.attributes('rel')).toBe('noopener')
            }
        }
    })
})
