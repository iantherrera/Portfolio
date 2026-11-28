<script setup>
defineProps({
    groups: { type: Array, required: true }
})
</script>

<template>
    <div class="groups">
        <div v-for="group in groups" :key="group.id" class="group">
            <h3 class="label">{{ group.label }}</h3>
            <ul class="chip-row">
                <li v-for="item in group.items" :key="item" class="chip">{{ item }}</li>
            </ul>
        </div>
    </div>
</template>

<style scoped>
.groups {
    display: grid;
    gap: 1.4rem;
}

.label {
    margin-bottom: .65rem;
    font-size: .8rem;
    font-weight: 500;
    letter-spacing: .16em;
    text-transform: uppercase;
    color: var(--text-faint);
}

@media (min-width: 720px) {
    .groups {
        grid-template-columns: repeat(2, 1fr);
        gap: 1.6rem 2.5rem;
    }
}
</style>
