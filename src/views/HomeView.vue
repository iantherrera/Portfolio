<script setup>
import HeroPanel from '../components/HeroPanel.vue'
import ExperienceList from '../components/ExperienceList.vue'
import SkillGroups from '../components/SkillGroups.vue'
import { useContent } from '../composables/useContent.js'

const { experience, education, skills, about, work } = useContent()

const featured = work.slice(0, 3)
</script>

<template>
    <!-- One root element, because <Transition> cannot animate a fragment:
         with several roots the route fade was silently skipped. -->
    <div class="view">
        <HeroPanel />

        <section class="section" aria-labelledby="featured-title">
            <div class="shell">
                <h2 v-reveal id="featured-title" class="section-title">Select Work</h2>
                <p v-reveal="60" class="section-lead">
                    The code written at my previous job is proprietary and confidential, but I can share how
                    I approached select problems. Here are examples of real-world problems I solved, and the
                    technical approach I took to each solution.
                </p>

                <ul class="preview">
                    <li v-for="(item, index) in featured" :key="item.id" v-reveal="index * 110" class="panel card">
                        <h3>
                            <RouterLink class="card-link" :to="{ name: 'work', hash: `#${item.id}` }">{{ item.title }}</RouterLink>
                        </h3>
                        <p>{{ item.result }}</p>
                        <ul class="chip-row">
                            <li v-for="tech in item.stack.slice(0, 3)" :key="tech" class="chip">{{ tech }}</li>
                        </ul>
                    </li>
                </ul>

                <RouterLink v-reveal="120" :to="{ name: 'work' }" class="btn">View More</RouterLink>
            </div>
        </section>

        <section class="section" aria-labelledby="experience-title">
            <div class="shell">
                <h2 v-reveal id="experience-title" class="section-title">Experience</h2>
                <div class="split">
                    <ExperienceList :roles="experience" :education="education" />
                </div>
            </div>
        </section>

        <section class="section" aria-labelledby="skills-title">
            <div class="shell">
                <h2 v-reveal id="skills-title" class="section-title">The stack I reach for</h2>
                <SkillGroups :groups="skills" />
            </div>
        </section>

        <section class="section" aria-labelledby="about-title">
            <div class="shell">
                <h2 v-reveal id="about-title" class="section-title">How I got here</h2>
                <div class="prose">
                    <p v-for="(paragraph, index) in about" :key="index" v-reveal="index * 100">{{ paragraph }}</p>
                </div>
                <RouterLink v-reveal="80" :to="{ name: 'design' }" class="btn">See the design work</RouterLink>
            </div>
        </section>
    </div>
</template>

<style scoped>
.preview {
    display: grid;
    gap: 1rem;
    margin: 1.75rem 0;
}

.card {
    position: relative;
    padding: 1.25rem;
    transition: border-color 160ms ease, transform 160ms ease;
}

.card:hover,
.card:focus-within {
    border-color: var(--accent);
    transform: translateY(-2px);
}

.card h3 {
    font-size: 1.1rem;
}

.card-link {
    color: var(--text);
}

/* Stretched over the whole panel, so the card is clickable while the link's
   accessible name stays the title rather than every word inside it. */
.card-link::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
}

.card p {
    margin: .5rem 0 .9rem;
    color: var(--text-dim);
    font-size: .95rem;
}

.split {
    max-width: 760px;
    margin-top: 1.75rem;
}

.prose {
    display: grid;
    gap: 1rem;
    max-width: 68ch;
    margin: 1.5rem 0;
    color: var(--text-dim);
}

@media (min-width: 760px) {
    .preview {
        grid-template-columns: repeat(3, 1fr);
    }
}
</style>
