<script setup>
import { useContent } from '../composables/useContent.js'

const { profile } = useContent()
const year = new Date().getFullYear()
</script>

<template>
    <footer class="site-footer">
        <div class="shell inner">
            <p class="copy">&copy; {{ year }} {{ profile.name }}</p>
            <ul class="links">
                <li><a :href="`mailto:${profile.email}`">Email</a></li>
                <li><a :href="profile.github" target="_blank" rel="noopener">GitHub<span class="sr-only"> (opens in a new tab)</span></a></li>
                <li><a :href="profile.linkedin" target="_blank" rel="noopener">LinkedIn<span class="sr-only"> (opens in a new tab)</span></a></li>
            </ul>
        </div>
    </footer>
</template>

<style scoped>
.site-footer {
    border-top: 1px solid var(--line);
    padding-block: 1.75rem;
}

.inner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: .75rem;
}

.copy {
    color: var(--text-faint);
    font-size: .9rem;
}

.links {
    display: flex;
    gap: 1.2rem;
    font-size: .9rem;
}
</style>
