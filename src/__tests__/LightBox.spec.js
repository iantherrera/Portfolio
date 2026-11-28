import { describe, expect, it } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import LightBox from '../components/LightBox.vue'

const piece = { src: '/images/design/poster.jpg', alt: 'Multimedia festival event poster, 2016' }

// A lightbox left mounted keeps its document keydown listener and its hold on
// body scroll, which leaks into whatever test runs next
enableAutoUnmount(afterEach)

describe('LightBox', () => {
    it('renders nothing while no piece is selected', () => {
        const wrapper = mount(LightBox, { props: { piece: null } })

        expect(wrapper.find('.backdrop').exists()).toBe(false)
    })

    it('shows the selected image, and labels the dialog with its description', async () => {
        const wrapper = mount(LightBox, { props: { piece } })

        const dialog = wrapper.find('[role="dialog"]')
        expect(dialog.attributes('aria-modal')).toBe('true')
        expect(dialog.attributes('aria-label')).toBe(piece.alt)
        expect(wrapper.find('img').attributes('src')).toBe(piece.src)
        expect(wrapper.find('img').attributes('alt')).toBe(piece.alt)
        expect(wrapper.find('figcaption').text()).toBe(piece.alt)
    })

    it('emits close when the close control is used', async () => {
        const wrapper = mount(LightBox, { props: { piece } })

        await wrapper.find('.close').trigger('click')

        expect(wrapper.emitted('close')).toHaveLength(1)
    })

    it('emits close on a click outside the image, but not on the image itself', async () => {
        const wrapper = mount(LightBox, { props: { piece } })

        await wrapper.find('.frame').trigger('click')
        expect(wrapper.emitted('close')).toBeUndefined()

        await wrapper.find('.backdrop').trigger('click')
        expect(wrapper.emitted('close')).toHaveLength(1)
    })

    it('emits close on Escape while open', async () => {
        const wrapper = mount(LightBox, { props: { piece }, attachTo: document.body })

        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))

        expect(wrapper.emitted('close')).toHaveLength(1)
        wrapper.unmount()
    })

    it('ignores Escape when nothing is open', async () => {
        const wrapper = mount(LightBox, { props: { piece: null }, attachTo: document.body })

        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))

        expect(wrapper.emitted('close')).toBeUndefined()
        wrapper.unmount()
    })

    it('stops listening for Escape once it is unmounted', async () => {
        const wrapper = mount(LightBox, { props: { piece }, attachTo: document.body })
        wrapper.unmount()

        // Would throw if the handler were still bound to a torn-down component
        expect(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))).not.toThrow()
    })

    it('keeps Tab inside the dialog, since aria-modal claims the page is unavailable', async () => {
        const wrapper = mount(LightBox, { props: { piece }, attachTo: document.body })
        await wrapper.vm.$nextTick()
        wrapper.find('.close').element.focus()

        const forward = new KeyboardEvent('keydown', { key: 'Tab', cancelable: true })
        document.dispatchEvent(forward)
        expect(forward.defaultPrevented).toBe(true)
        expect(document.activeElement).toBe(wrapper.find('.close').element)

        const backward = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, cancelable: true })
        document.dispatchEvent(backward)
        expect(backward.defaultPrevented).toBe(true)
        expect(document.activeElement).toBe(wrapper.find('.close').element)

        wrapper.unmount()
    })

    it('leaves Tab alone when nothing is open', async () => {
        const wrapper = mount(LightBox, { props: { piece: null }, attachTo: document.body })

        const event = new KeyboardEvent('keydown', { key: 'Tab', cancelable: true })
        document.dispatchEvent(event)

        expect(event.defaultPrevented).toBe(false)
        wrapper.unmount()
    })

    it('locks the page behind it, and gives the scroll back on close', async () => {
        const wrapper = mount(LightBox, { props: { piece: null }, attachTo: document.body })
        expect(document.body.style.overflow).toBe('')

        await wrapper.setProps({ piece })
        expect(document.body.style.overflow).toBe('hidden')

        await wrapper.setProps({ piece: null })
        expect(document.body.style.overflow).toBe('')

        wrapper.unmount()
    })

    it('gives the scroll back even if it is torn down while open', async () => {
        const wrapper = mount(LightBox, { props: { piece }, attachTo: document.body })
        await wrapper.vm.$nextTick()
        expect(document.body.style.overflow).toBe('hidden')

        wrapper.unmount()

        // Otherwise a route change mid-lightbox leaves the site unscrollable
        expect(document.body.style.overflow).toBe('')
    })

    it('moves focus to the close control when it opens', async () => {
        const wrapper = mount(LightBox, { props: { piece: null }, attachTo: document.body })

        await wrapper.setProps({ piece })
        await wrapper.vm.$nextTick()

        expect(document.activeElement).toBe(wrapper.find('.close').element)
        wrapper.unmount()
    })
})
