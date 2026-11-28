<script setup>
defineProps({
    project: { type: Object, required: true }
})
</script>

<template>
    <article class="panel card">
        <img v-if="project.image" class="shot" :src="project.image" :alt="project.imageAlt" width="800"
            height="500" loading="lazy">

        <div class="body">
            <h3 class="name">{{ project.name }}</h3>
            <p class="tagline">{{ project.tagline }}</p>
            <p class="detail">{{ project.detail }}</p>

            <ul class="chip-row">
                <li v-for="tech in project.stack" :key="tech" class="chip">{{ tech }}</li>
            </ul>

            <a class="repo" :href="project.repo" target="_blank" rel="noopener"
                :aria-label="`View the ${project.name} repository on GitHub`">
                View repository &rarr;
            </a>
        </div>
    </article>
</template>

<style scoped>
.card {
    overflow: hidden;
    /* This card does carry a link, so a lift is an honest affordance here */
    transition: transform 280ms var(--ease-out), border-color 260ms ease;
}

.card:hover {
    transform: translateY(-4px);
}

.card:hover .repo {
    color: var(--text);
}

.card:hover .shot {
    transform: scale(1.03);
}

.shot {
    width: 100%;
    height: 260px;
    object-fit: cover;
    object-position: top;
    border-bottom: 1px solid var(--line);
    transition: transform 600ms var(--ease-out);
}

.body {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: .75rem;
    padding: 1.4rem;
}

.name {
    font-size: 1.3rem;
}

.tagline {
    color: var(--text);
    font-size: 1rem;
}

.detail {
    color: var(--text-dim);
    font-size: .93rem;
}

.repo {
    font-family: var(--font-display);
    font-size: .95rem;
    font-weight: 500;
}
</style>
