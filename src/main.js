import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { reveal } from './directives/reveal.js'
import './assets/base.css'

createApp(App).use(router).directive('reveal', reveal).mount('#app')

// The fallback above the bundle is revealed by a timer if nothing mounts; a
// slow-but-successful boot would otherwise leave it on screen beside the app.
document.querySelector('.fallback')?.remove()
