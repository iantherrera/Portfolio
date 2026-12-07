import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { Transition, h } from 'vue'
import HomeView from '../views/HomeView.vue'
import WorkView from '../views/WorkView.vue'
import DesignView from '../views/DesignView.vue'
import ConnectView from '../views/ConnectView.vue'

// A view with several top-level siblings is a fragment, and Vue cannot put the
// fade classes on a fragment: it warns on render and then animates nothing.
// Everything else still works, so the only symptom is a transition that quietly
// does not play — which is how this went unnoticed through the whole rebuild.
const DEAD_TRANSITION = 'cannot be animated'

// transition: false matters more than it looks. Test Utils stubs <Transition>
// by default, and the stub never sets vnode.transition, so the warning this
// whole file is built on can never fire and every assertion below passes
// vacuously. The control test at the bottom is what keeps that honest.
const stubs = { RouterLink: { template: '<a><slot /></a>' }, transition: false }

const mountInsideTransition = (view) =>
    mount(
        // The same wrapper App.vue puts every view in
        { render: () => h(Transition, { name: 'fade', mode: 'out-in' }, () => h(view)) },
        { global: { stubs } }
    )

const warningsFrom = (mountFn) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    mountFn()
    return warn.mock.calls.flat().join(' ')
}

const views = [
    ['HomeView', HomeView],
    ['WorkView', WorkView],
    ['DesignView', DesignView],
    ['ConnectView', ConnectView]
]

afterEach(() => {
    vi.restoreAllMocks()
})

describe('views rendered inside the route transition', () => {
    it.each(views)('%s gives the Transition a single element to animate', (_name, view) => {
        expect(warningsFrom(() => mountInsideTransition(view))).not.toContain(DEAD_TRANSITION)
    })

    it('catches a view that renders several roots', () => {
        const multiRoot = { template: '<p>one</p><p>two</p>' }

        // Proof the four assertions above are load-bearing rather than passing
        // because nothing was ever capable of warning
        expect(warningsFrom(() => mountInsideTransition(multiRoot))).toContain(DEAD_TRANSITION)
    })
})
