<script setup>
import { ref } from 'vue'
import { useContent } from '../composables/useContent.js'
import { useParallax } from '../composables/useParallax.js'

const { profile } = useContent()

// Parallax goes on the image, not the figure: the figure runs the rise-in
// animation, whose filled final frame would override an inline transform
const portrait = ref(null)
useParallax(portrait, { strength: 0.14, maxShift: 56 })
</script>

<template>
    <section class="hero section">
        <div class="shell grid">
            <div class="copy">
                <p class="status rise-in"><span class="dot" aria-hidden="true"></span>{{ profile.availability }}</p>

                <h1 class="rise-in" style="--rise-delay: 80ms">{{ profile.headline }}</h1>

                <p class="summary rise-in" style="--rise-delay: 200ms">{{ profile.summary }}</p>

                <p class="meta rise-in" style="--rise-delay: 280ms">{{ profile.location }}</p>

                <div class="actions rise-in" style="--rise-delay: 340ms">
                    <RouterLink :to="{ name: 'work' }" class="btn btn-primary">See the work</RouterLink>
                    <a class="btn" :href="profile.resume" target="_blank" rel="noopener">Résumé<span class="sr-only"> (PDF, opens in a new tab)</span></a>
                    <a class="btn" :href="`mailto:${profile.email}`">Email me</a>
                    <a class="btn" :href="profile.github" target="_blank" rel="noopener">GitHub<span class="sr-only"> (opens in a new tab)</span></a>
                    <a class="btn" :href="profile.linkedin" target="_blank" rel="noopener">LinkedIn<span class="sr-only"> (opens in a new tab)</span></a>
                </div>
            </div>

            <figure class="portrait rise-in" style="--rise-delay: 140ms">
                <img ref="portrait" :src="profile.headshot" :alt="`Photograph of ${profile.name}`" width="800" height="800">
            </figure>
        </div>
    </section>
</template>

<style scoped>
.hero {
    position: relative;
    isolation: isolate;
}

/* The grid belongs where there is room for it. It stops before the work
   sections, where it would only sit behind dense prose. */
.hero::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background-image:
        linear-gradient(var(--grid) 1px, transparent 1px),
        linear-gradient(90deg, var(--grid) 1px, transparent 1px);
    background-size: 32px 32px;
    -webkit-mask-image: linear-gradient(to bottom, #000, transparent 88%);
    mask-image: linear-gradient(to bottom, #000, transparent 88%);
}

.grid {
    display: grid;
    gap: clamp(1.5rem, 5vw, 3rem);
    align-items: center;
}

.status {
    display: inline-flex;
    align-items: center;
    gap: .5rem;
    margin-bottom: 1.1rem;
    padding: .3rem .8rem;
    border: 1px solid var(--line-strong);
    background: var(--surface);
    color: var(--text-dim);
    font-family: var(--font-mono);
    font-size: .76rem;
    letter-spacing: .04em;
}

.dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent);
}

h1 {
    font-size: clamp(2rem, 5.6vw, 3.1rem);
    max-width: 18ch;
}

.summary {
    max-width: 58ch;
    margin-top: 1.1rem;
    color: var(--text-dim);
    font-size: 1.05rem;
}

.meta {
    margin-top: 1rem;
    color: var(--text-faint);
    font-size: .9rem;
}

.actions {
    display: flex;
    flex-wrap: wrap;
    gap: .6rem;
    margin-top: 1.6rem;
}

.portrait {
    order: -1;
    max-width: 260px;
}

.portrait img {
    width: 100%;
    height: auto;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius);
    object-fit: cover;
}

@media (min-width: 880px) {
    .grid {
        grid-template-columns: 1.35fr .65fr;
    }

    .portrait {
        order: 0;
        max-width: none;
        justify-self: end;
    }
}
</style>
