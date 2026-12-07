<script setup>
import WorkBrowser from '../components/WorkBrowser.vue'
import ProjectCard from '../components/ProjectCard.vue'
import { useContent } from '../composables/useContent.js'

const { work, projects, profile } = useContent()
</script>

<template>
    <!-- One root element, because <Transition> cannot animate a fragment:
         with several roots the route fade was silently skipped. -->
    <div class="view">
        <section class="section" aria-labelledby="work-title">
            <div class="shell">
                <h1 v-reveal id="work-title" class="section-title">What I shipped at Virtual Peaker</h1>
                <p v-reveal="120" class="section-lead">
                    A multi-tenant SaaS platform serving business customers, their end users and thousands
                    of connected devices. My team owned Relay, its customer engagement suite: device enrollment, incentive
                    processing and customer messaging. The code is proprietary, so what follows is the problem
                    and what changed — filter for the kind of work you care about.
                </p>

                <div class="browser-wrap">
                    <WorkBrowser :work="work" />
                </div>
            </div>
        </section>

        <section class="section" aria-labelledby="projects-title">
            <div class="shell">
                <h2 v-reveal id="projects-title" class="section-title">Personal projects</h2>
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
    </div>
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
