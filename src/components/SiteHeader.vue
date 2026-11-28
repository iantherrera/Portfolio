<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useContent } from '../composables/useContent.js'

const { profile } = useContent()
const route = useRoute()
const open = ref(false)

// The header is translucent; once the page moves under it, it earns an edge
const scrolled = ref(false)
const onScroll = () => { scrolled.value = window.scrollY > 8 }

onMounted(() => {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

const links = [
    { to: { name: 'home' }, label: 'About' },
    { to: { name: 'work' }, label: 'Work' },
    { to: { name: 'design' }, label: 'Design' },
    { to: { name: 'connect' }, label: 'Connect' }
]

// Following a link on a phone should close the menu behind it
watch(() => route.fullPath, () => { open.value = false })
</script>

<template>
    <header class="site-header" :class="{ 'is-scrolled': scrolled }">
        <div class="shell bar">
            <RouterLink :to="{ name: 'home' }" class="brand">
                <span class="brand-name">{{ profile.name }}</span>
                <span class="brand-role">{{ profile.role }}</span>
            </RouterLink>

            <button type="button" class="toggle" :aria-expanded="open" aria-controls="site-nav"
                @click="open = !open">
                <span class="toggle-bars" :class="{ 'is-open': open }" aria-hidden="true">
                    <span></span><span></span><span></span>
                </span>
                <span class="sr-only">{{ open ? 'Close menu' : 'Open menu' }}</span>
            </button>

            <nav id="site-nav" class="nav" :class="{ 'is-open': open }" aria-label="Main">
                <ul>
                    <li v-for="link in links" :key="link.label">
                        <RouterLink :to="link.to" class="nav-link">{{ link.label }}</RouterLink>
                    </li>
                </ul>
            </nav>
        </div>
    </header>
</template>

<style scoped>
.site-header {
    position: sticky;
    top: 0;
    z-index: 20;
    background: var(--bg-veil);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--line);
    transition: border-color 240ms ease, box-shadow 240ms ease;
}

.site-header.is-scrolled {
    border-bottom-color: var(--line-strong);
    box-shadow: 0 12px 30px -24px rgba(0, 0, 0, .95);
}

.bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    min-height: 66px;
    flex-wrap: wrap;
}

.brand {
    display: flex;
    flex-direction: column;
    color: var(--text);
}

.brand-name {
    font-family: var(--font-display);
    font-size: 1.05rem;
    font-weight: 600;
    letter-spacing: .02em;
}

.brand-role {
    font-size: .76rem;
    letter-spacing: .16em;
    text-transform: uppercase;
    color: var(--text-faint);
}

.toggle {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border: 1px solid var(--line-control);
    border-radius: var(--radius-sm);
    background: transparent;
}

.toggle-bars {
    display: grid;
    gap: 4px;
    width: 18px;
}

.toggle-bars span {
    display: block;
    height: 2px;
    background: var(--text);
    border-radius: 2px;
    transition: transform 180ms ease, opacity 140ms ease;
}

.toggle-bars.is-open span:nth-child(1) {
    transform: translateY(6px) rotate(45deg);
}

.toggle-bars.is-open span:nth-child(2) {
    opacity: 0;
}

.toggle-bars.is-open span:nth-child(3) {
    transform: translateY(-6px) rotate(-45deg);
}

.nav {
    display: none;
    flex-basis: 100%;
}

.nav.is-open {
    display: block;
    padding-bottom: .75rem;
}

.nav ul {
    display: flex;
    flex-direction: column;
    gap: .15rem;
}

.nav-link {
    position: relative;
    display: block;
    padding: .55rem .25rem;
    color: var(--text-dim);
    font-family: var(--font-display);
    font-size: .95rem;
    transition: color 180ms ease;
}

/* Grown from the left rather than faded in, so the hover reads as a stroke */
.nav-link::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2px;
    border-radius: 2px;
    background: var(--accent);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 240ms var(--ease-out);
}

.nav-link:hover {
    color: var(--text);
}

.nav-link:hover::after,
.nav-link.router-link-active::after {
    transform: scaleX(1);
}

.nav-link.router-link-active {
    color: var(--text);
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
}

@media (min-width: 720px) {
    .toggle {
        display: none;
    }

    .nav {
        display: block;
        flex-basis: auto;
    }

    .nav ul {
        flex-direction: row;
        gap: 1.6rem;
    }

    .nav-link {
        padding: .2rem 0;
    }
}
</style>
