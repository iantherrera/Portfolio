<script setup>
import WorkCard from './WorkCard.vue'
import { useWorkFilter } from '../composables/useWorkFilter.js'

const props = defineProps({
    work: { type: Array, required: true }
})

const { activeTag, query, tags, results, isFiltered, reset } = useWorkFilter(props.work)

// A card on its way out still occupies its grid cell, so the cards that
// remain cannot start moving until it is finally removed — which lands as a
// snap rather than a glide. Freezing its box and lifting it out of flow lets
// the survivors run their move transition straight away.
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

        <!-- Entrance is the transition's job here, not v-reveal's. These cards
             re-render whenever the filter changes, and a scroll-triggered reveal
             would leave any card below the fold holding its space at zero
             opacity — a hole in a list the count says is full. -->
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
    padding: .3em .85em;
    border: 1px solid var(--line-control);
    border-radius: 999px;
    background: var(--surface);
    color: var(--text-dim);
    font-size: .85rem;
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

.search input {
    width: min(100%, 280px);
    padding: .5rem .85rem;
    border: 1px solid var(--line-control);
    border-radius: 999px;
    background: var(--surface);
    color: var(--text);
    font: inherit;
    font-size: .9rem;
}

.search input::placeholder {
    color: var(--text-faint);
}

.count {
    margin-bottom: 1.1rem;
    color: var(--text-faint);
    font-size: .85rem;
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

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
}

@media (min-width: 860px) {
    .results {
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>
