<script setup>
import { useContent } from '../composables/useContent.js'

const { profile } = useContent()
</script>

<template>
    <section class="hero section">
        <div class="shell grid">
            <div class="copy">
                <p class="status"><span class="dot" aria-hidden="true"></span>{{ profile.availability }}</p>

                <h1>{{ profile.headline }}</h1>

                <p class="summary">{{ profile.summary }}</p>

                <p class="meta">{{ profile.location }}</p>

                <div class="actions">
                    <RouterLink :to="{ name: 'work' }" class="btn btn-primary">See the work</RouterLink>
                    <a class="btn" :href="`mailto:${profile.email}`">Email me</a>
                    <a class="btn" :href="profile.github" target="_blank" rel="noopener">GitHub</a>
                    <a class="btn" :href="profile.linkedin" target="_blank" rel="noopener">LinkedIn</a>
                </div>
            </div>

            <figure class="portrait">
                <img :src="profile.headshot" :alt="`Photograph of ${profile.name}`" width="420" height="560">
            </figure>
        </div>
    </section>
</template>

<style scoped>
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
    padding: .3rem .85rem;
    border: 1px solid var(--line-strong);
    border-radius: 999px;
    background: var(--surface);
    color: var(--text-dim);
    font-size: .82rem;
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
