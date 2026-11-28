import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import GalleryGrid from '../components/GalleryGrid.vue'

const pieces = [
    { src: '/images/design/one.jpg', alt: 'Event poster, 2015' },
    { src: '/images/design/two.jpg', alt: 'Logo design' }
]

const mountGrid = () => mount(GalleryGrid, { props: { pieces }, attachTo: document.body })

describe('GalleryGrid', () => {
    it('renders one keyboard-reachable trigger per piece', () => {
        const wrapper = mountGrid()
        const thumbs = wrapper.findAll('.thumb')

        expect(thumbs).toHaveLength(2)
        // Buttons rather than anchors: these open a dialog, they do not navigate
        expect(thumbs[0].element.tagName).toBe('BUTTON')
        expect(thumbs[0].attributes('aria-label')).toBe('Enlarge: Event poster, 2015')
        wrapper.unmount()
    })

    it('opens the lightbox on the piece that was clicked', async () => {
        const wrapper = mountGrid()

        await wrapper.findAll('.thumb')[1].trigger('click')

        expect(wrapper.find('[role="dialog"]').attributes('aria-label')).toBe('Logo design')
        wrapper.unmount()
    })

    it('closes again, and hands focus back to the thumbnail that opened it', async () => {
        const wrapper = mountGrid()
        const thumb = wrapper.findAll('.thumb')[0]

        await thumb.trigger('click')
        await wrapper.find('.close').trigger('click')

        expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
        expect(document.activeElement).toBe(thumb.element)
        wrapper.unmount()
    })
})
