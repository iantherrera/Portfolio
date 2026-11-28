import { computed, ref } from 'vue'

// Kept out of the component so the filtering can be tested without markup.
export function useWorkFilter(work) {
    const activeTag = ref('All')
    const query = ref('')

    const tags = computed(() => ['All', ...new Set(work.flatMap((item) => item.tags))])

    const matchesTag = (item) => activeTag.value === 'All' || item.tags.includes(activeTag.value)

    const matchesQuery = (item) => {
        const term = query.value.trim().toLowerCase()
        if (!term) return true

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
