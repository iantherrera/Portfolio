<script setup>
import HeroPanel from '../components/HeroPanel.vue'
import ExperienceList from '../components/ExperienceList.vue'
import SkillGroups from '../components/SkillGroups.vue'
import { useContent } from '../composables/useContent.js'

const { experience, education, skills, about, work } = useContent()

const featured = work.slice(0, 3)
</script>

<template>
    <HeroPanel />

    <section class="section" aria-labelledby="featured-title">
        <div class="shell">
            <span v-reveal class="eyebrow">A sample</span>
            <h2 v-reveal="60" id="featured-title" class="section-title">What that looked like in practice</h2>
            <p v-reveal="120" class="section-lead">
                All of it on one platform: a virtual power plant built from thousands of devices in
                people’s homes, where a slow page wastes a manager’s morning and a duplicate payment
                costs a utility real money.
            </p>

            <ul class="preview">
                <li v-for="(item, index) in featured" :key="item.id" v-reveal="index * 110" class="panel card">
                    <h3>{{ item.title }}</h3>
                    <p>{{ item.result }}</p>
                    <ul class="chip-row">
                        <li v-for="tech in item.stack.slice(0, 3)" :key="tech" class="chip">{{ tech }}</li>
                    </ul>
                </li>
            </ul>

            <RouterLink v-reveal="120" :to="{ name: 'work' }" class="btn">All {{ work.length }}, in detail</RouterLink>
        </div>
    </section>

    <section class="section" aria-labelledby="experience-title">
        <div class="shell">
            <span v-reveal class="eyebrow">Experience</span>
            <h2 v-reveal="60" id="experience-title" class="section-title">Intern to engineer in three years</h2>
            <div class="split">
                <ExperienceList :roles="experience" :education="education" />
            </div>
        </div>
    </section>

    <section class="section" aria-labelledby="skills-title">
        <div class="shell">
            <span v-reveal class="eyebrow">Stack</span>
            <h2 v-reveal="60" id="skills-title" class="section-title">What I reach for</h2>
            <SkillGroups :groups="skills" />
        </div>
    </section>

    <section class="section" aria-labelledby="about-title">
        <div class="shell">
            <span v-reveal class="eyebrow">About</span>
            <h2 v-reveal="60" id="about-title" class="section-title">How I got here</h2>
            <div class="prose">
                <p v-for="(paragraph, index) in about" :key="index" v-reveal="index * 100">{{ paragraph }}</p>
            </div>
            <RouterLink v-reveal="80" :to="{ name: 'design' }" class="btn">See the design work</RouterLink>
        </div>
    </section>
</template>

<style scoped>
.preview {
    display: grid;
    gap: 1rem;
    margin: 1.75rem 0;
}

.card {
    padding: 1.25rem;
}

.card h3 {
    font-size: 1.1rem;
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
