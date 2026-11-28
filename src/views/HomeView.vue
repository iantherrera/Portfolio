<script setup>
import HeroPanel from '../components/HeroPanel.vue'
import ExperienceList from '../components/ExperienceList.vue'
import SkillGroups from '../components/SkillGroups.vue'
import { useContent } from '../composables/useContent.js'

const { experience, education, skills, about, work } = useContent()

// The landing page previews the work rather than repeating it
const featured = work.slice(0, 3)
</script>

<template>
    <HeroPanel />

    <section class="section" aria-labelledby="featured-title">
        <div class="shell">
            <span class="eyebrow">Selected work</span>
            <h2 id="featured-title" class="section-title">What that looked like in practice</h2>
            <p class="section-lead">
                Three years of it, on a platform where a slow page wastes a manager's morning and a repeated
                payment costs a utility real money.
            </p>

            <ul class="preview">
                <li v-for="item in featured" :key="item.id" class="panel card">
                    <h3>{{ item.title }}</h3>
                    <p>{{ item.result }}</p>
                    <ul class="chip-row">
                        <li v-for="tech in item.stack.slice(0, 3)" :key="tech" class="chip">{{ tech }}</li>
                    </ul>
                </li>
            </ul>

            <RouterLink :to="{ name: 'work' }" class="btn">All six, in detail</RouterLink>
        </div>
    </section>

    <section class="section" aria-labelledby="experience-title">
        <div class="shell">
            <span class="eyebrow">Experience</span>
            <h2 id="experience-title" class="section-title">Intern to engineer in three years</h2>
            <div class="split">
                <ExperienceList :roles="experience" :education="education" />
            </div>
        </div>
    </section>

    <section class="section" aria-labelledby="skills-title">
        <div class="shell">
            <span class="eyebrow">Stack</span>
            <h2 id="skills-title" class="section-title">What I reach for</h2>
            <SkillGroups :groups="skills" />
        </div>
    </section>

    <section class="section" aria-labelledby="about-title">
        <div class="shell">
            <span class="eyebrow">About</span>
            <h2 id="about-title" class="section-title">The long way round</h2>
            <div class="prose">
                <p v-for="(paragraph, index) in about" :key="index">{{ paragraph }}</p>
            </div>
            <RouterLink :to="{ name: 'design' }" class="btn">See the design work</RouterLink>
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
