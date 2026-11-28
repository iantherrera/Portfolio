import { computed, ref } from 'vue'

// Owns the two pieces of state the work browser filters on. Kept out of the
// component so the filtering can be tested on its own, and so a second view
// could reuse it without inheriting the markup.
export function useWorkFilter(work) {
    const activeTag = ref('All')
    const query = ref('')

    // Every tag that actually appears on an item, in first-seen order
    const tags = computed(() => ['All', ...new Set(work.flatMap((item) => item.tags))])

    const matchesTag = (item) => activeTag.value === 'All' || item.tags.includes(activeTag.value)

    const matchesQuery = (item) => {
        const term = query.value.trim().toLowerCase()
        if (!term) return true

        // Everything a visitor might reasonably type: the words on the card,
        // the technologies behind it, and the tags themselves
        return [item.title, item.org, item.problem, item.approach, item.result, ...item.stack, ...item.tags]
            .join(' ')
            .toLowerCase()
            .includes(term)
    }

    const results = computed(() => work.filter((item) => matchesTag(item) && matchesQuery(item)))

    const isFiltered = computed(() => activeTag.value !== 'All' || query.value.trim() !== '')

    const reset = () => {
        activeTag.value = 'All'
        query.value = ''
    }

    return { activeTag, query, tags, results, isFiltered, reset }
}
