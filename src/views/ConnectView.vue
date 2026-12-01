<script setup>
import { useContent } from '../composables/useContent.js'

const { profile } = useContent()

const channels = [
    { id: 'email', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { id: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/iantherrera', href: profile.linkedin },
    { id: 'github', label: 'GitHub', value: 'github.com/iantherrera', href: profile.github },
    { id: 'resume', label: 'Résumé', value: 'resume.pdf', href: profile.resume }
]
</script>

<template>
    <section class="section" aria-labelledby="connect-title">
        <div class="shell">
            <span v-reveal class="eyebrow">Connect</span>
            <h1 v-reveal="60" id="connect-title" class="section-title">Let’s talk</h1>
            <p v-reveal="120" class="section-lead">
                I’m looking for my next full-stack software engineering role — remote or in the Louisville
                area. Email is the fastest way to reach me, and I answer everything.
            </p>

            <ul class="channels">
                <li v-for="(channel, index) in channels" :key="channel.id" v-reveal="index * 110"
                    class="panel row">
                    <span class="label">{{ channel.label }}</span>
                    <a :href="channel.href" :target="channel.id === 'email' ? null : '_blank'"
                        :rel="channel.id === 'email' ? null : 'noopener'">{{ channel.value }}<span
                            v-if="channel.id !== 'email'" class="sr-only"> (opens in a new tab)</span></a>
                </li>
                <li v-reveal="440" class="panel row">
                    <span class="label">Based in</span>
                    <span class="plain">{{ profile.location }}</span>
                </li>
            </ul>
        </div>
    </section>
</template>

<style scoped>
.channels {
    display: grid;
    gap: .75rem;
    max-width: 640px;
    margin-top: 1.75rem;
}

.row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: .5rem;
    padding: 1rem 1.2rem;
}

.label {
    font-family: var(--font-mono);
    font-size: .72rem;
    font-weight: 500;
    letter-spacing: .16em;
    text-transform: uppercase;
    color: var(--text-faint);
}

.plain {
    color: var(--text-dim);
}
</style>
