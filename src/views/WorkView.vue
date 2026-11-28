<script setup>
import WorkBrowser from '../components/WorkBrowser.vue'
import ProjectCard from '../components/ProjectCard.vue'
import { useContent } from '../composables/useContent.js'

const { work, projects, profile } = useContent()
</script>

<template>
    <section class="section" aria-labelledby="work-title">
        <div class="shell">
            <span v-reveal class="eyebrow">Selected work</span>
            <h1 v-reveal="60" id="work-title" class="section-title">What I shipped at Virtual Peaker</h1>
            <p v-reveal="120" class="section-lead">
                Virtual Peaker's platform turns thousands of behind-the-meter devices into virtual power
                plants for several utilities and their customers. My team owned <a
                    href="https://virtual-peaker.com/platform/customer-engagement-suite/" target="_blank"
                    rel="noopener">Relay<span class="sr-only"> (opens in a new tab)</span></a>, its customer
                engagement suite: device enrollment, incentive processing and customer messaging. The code
                is proprietary, so what follows is the problem and what changed — filter by the part of
                the stack you care about.
            </p>

            <div class="browser-wrap">
                <WorkBrowser :work="work" />
            </div>
        </div>
    </section>

    <section class="section" aria-labelledby="projects-title">
        <div class="shell">
            <span v-reveal class="eyebrow">Personal projects</span>
            <h2 v-reveal="60" id="projects-title" class="section-title">Code you can actually read</h2>
            <p v-reveal="120" class="section-lead">
                Everything above sits in a private repository. These two do not — both are public on
                <a :href="profile.github" target="_blank" rel="noopener">GitHub<span class="sr-only"> (opens in a new tab)</span></a>, tests and all.
            </p>

            <ul class="projects">
                <li v-for="(project, index) in projects" :key="project.id" v-reveal="index * 130">
                    <ProjectCard :project="project" />
                </li>
            </ul>
        </div>
    </section>
</template>

<style scoped>
.browser-wrap {
    margin-top: 1.75rem;
}

.projects {
    display: grid;
    gap: 1.25rem;
    margin-top: 1.75rem;
}

@media (min-width: 860px) {
    .projects {
        grid-template-columns: repeat(2, 1fr);
        align-items: start;
    }
}
</style>
