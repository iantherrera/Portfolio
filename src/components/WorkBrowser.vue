<script setup>
import WorkCard from './WorkCard.vue'
import { useWorkFilter } from '../composables/useWorkFilter.js'

const props = defineProps({
    work: { type: Array, required: true }
})

const { activeTag, query, tags, results, isFiltered, reset } = useWorkFilter(props.work)

// A leaving card still occupies its grid cell, so the survivors cannot start
// moving until it is removed — a snap rather than a glide. Freezing its box
// and lifting it out of flow lets their move transition run straight away.
const onLeave = (el) => {
    const { offsetWidth, offsetHeight, offsetTop, offsetLeft } = el

    el.style.width = `${offsetWidth}px`
    el.style.height = `${offsetHeight}px`
    el.style.top = `${offsetTop}px`
    el.style.left = `${offsetLeft}px`
    el.style.position = 'absolute'
}
</script>

<template>
    <div class="browser">
        <div class="controls">
            <ul class="tags" role="list">
                <li v-for="tag in tags" :key="tag">
                    <button type="button" class="tag" :class="{ 'is-active': tag === activeTag }"
                        :aria-pressed="tag === activeTag" @click="activeTag = tag">
                        {{ tag }}
                    </button>
                </li>
            </ul>

            <div class="search">
                <label class="sr-only" for="work-search">Search the work</label>
                <input id="work-search" v-model="query" type="search" placeholder="Search — try “idempotent”"
                    autocomplete="off">
            </div>
        </div>

        <p class="count" role="status" aria-live="polite">
            {{ results.length }} of {{ work.length }} shown
            <button v-if="isFiltered" type="button" class="clear" @click="reset">Clear filters</button>
        </p>

        <!-- Entrance belongs to the transition, not v-reveal: these cards
             re-render on every filter change, and a scroll-triggered reveal
             leaves any card below the fold holding its space at zero opacity -->
        <TransitionGroup v-if="results.length" tag="ul" name="card" class="results" appear @leave="onLeave">
            <li v-for="(item, index) in results" :key="item.id"
                :style="{ '--card-delay': `${Math.min(index, 5) * 70}ms` }">
                <WorkCard :item="item" />
            </li>
        </TransitionGroup>

        <p v-else class="empty panel">
            Nothing matches that. <button type="button" class="clear" @click="reset">Show everything</button>
        </p>
    </div>
</template>

<style scoped>
.controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1.1rem;
}

.tags {
    display: flex;
    flex-wrap: wrap;
    gap: .4rem;
}

.tag {
    padding: .3em .8em;
    border: 1px solid var(--line-control);
    border-radius: 0;
    background: var(--surface);
    color: var(--text-dim);
    font-family: var(--font-mono);
    font-size: .78rem;
    transition: border-color 150ms ease, color 150ms ease, background-color 150ms ease;
}

.tag:hover {
    border-color: var(--accent);
    color: var(--text);
}

.tag.is-active {
    border-color: var(--accent);
    background: var(--accent);
    color: var(--accent-ink);
    font-weight: 600;
}

.search {
    /* grows to fill the row instead of shrinking to its placeholder */
    flex: 1 1 220px;
    max-width: 330px;
}

.search input {
    width: 100%;
    padding: .5rem .85rem;
    border: 1px solid var(--line-control);
    border-radius: 0;
    background: var(--surface);
    color: var(--text);
    font-family: var(--font-mono);
    font-size: .82rem;
}

.search input::placeholder {
    color: var(--text-faint);
}

.count {
    margin-bottom: 1.1rem;
    color: var(--text-faint);
    font-family: var(--font-mono);
    font-size: .78rem;
}

.clear {
    margin-left: .5rem;
    padding: 0;
    border: 0;
    background: none;
    color: var(--accent);
    font-size: .85rem;
    text-decoration: underline;
}

.results {
    position: relative;
    display: grid;
    gap: 1rem;
}

.empty {
    padding: 2rem 1.4rem;
    text-align: center;
    color: var(--text-dim);
}

@media (min-width: 860px) {
    .results {
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>
