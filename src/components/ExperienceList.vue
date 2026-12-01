<script setup>
defineProps({
    roles: { type: Array, required: true },
    education: { type: Array, required: true }
})
</script>

<template>
    <ol class="timeline">
        <li v-for="(role, index) in roles" :key="role.id" v-reveal="index * 110" class="entry">
            <div class="head">
                <h3 class="role">{{ role.role }}</h3>
                <p class="period">{{ role.period }}</p>
            </div>
            <p class="org">{{ role.org }} &middot; <span class="place">{{ role.place }}</span></p>
            <ul class="points">
                <li v-for="point in role.points" :key="point.text">
                    <span v-if="point.label" class="point-label">{{ point.label }}:</span>
                    {{ point.text }}
                </li>
            </ul>
        </li>
    </ol>

    <h3 v-reveal class="edu-title">Education</h3>
    <ul class="edu">
        <li v-for="(item, index) in education" :key="item.id" v-reveal="index * 110">
            <span class="award">{{ item.award }}</span>
            <span class="where">{{ item.org }} &middot; {{ item.year }}</span>
        </li>
    </ul>
</template>

<style scoped>
.timeline {
    /* The list marker sits in this padding, between the rule and the text, so
       the rail needs room for the dot, the number and a gap between them. One
       value because the dot is placed against it. */
    --rail: 2.6rem;
    display: grid;
    gap: 1.5rem;
    border-left: 1px solid var(--line);
    padding-left: var(--rail);
}

.entry {
    position: relative;
}

/* The marker sits on the rule the list is drawn against */
.entry::before {
    content: '';
    position: absolute;
    left: calc(-1 * var(--rail) - 4.5px);
    top: .55rem;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
}

.head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: .5rem;
}

.role {
    font-size: 1.12rem;
}

.period {
    color: var(--text-faint);
    font-family: var(--font-mono);
    font-size: .78rem;
    font-variant-numeric: tabular-nums;
}

.org {
    margin-top: .15rem;
    color: var(--accent);
    font-size: .95rem;
}

.place {
    color: var(--text-faint);
}

.points {
    display: grid;
    gap: .35rem;
    margin-top: .7rem;
}

.points li {
    position: relative;
    padding-left: 1.1rem;
    color: var(--text-dim);
    font-size: .95rem;
}

.point-label {
    color: var(--text);
    font-weight: 500;
}

.points li::before {
    content: '';
    position: absolute;
    left: 0;
    top: .62em;
    width: 5px;
    height: 1px;
    background: var(--line-strong);
}

.edu-title {
    font-family: var(--font-mono);
    margin-top: 2.25rem;
    margin-bottom: .9rem;
    font-size: 1rem;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: var(--text-faint);
}

.edu {
    display: grid;
    gap: .6rem;
}

.edu li {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: .4rem;
    padding-bottom: .6rem;
    border-bottom: 1px solid var(--line);
}

.award {
    font-weight: 500;
}

.where {
    color: var(--text-faint);
    font-size: .88rem;
}
</style>
