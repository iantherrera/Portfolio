import { config } from '@vue/test-utils'
import { reveal } from '../directives/reveal.js'

// Components under test use v-reveal, which is registered on the app in
// main.js — test mounts have no app, so it is registered here instead.
// jsdom provides neither matchMedia nor IntersectionObserver, and the
// directive is written to no-op when either is missing, so mounting is safe.
config.global.directives = { reveal }
