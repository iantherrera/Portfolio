<script setup>
import { ref } from 'vue'
import LightBox from './LightBox.vue'

defineProps({
    pieces: { type: Array, required: true }
})

const selected = ref(null)
// Remembers the thumbnail that opened the lightbox, so focus can go back to it
const opener = ref(null)

// Capped so the last thumbnail in a long grid is not still waiting to appear
const revealDelay = (index) => Math.min(index, 7) * 80

const open = (piece, event) => {
    opener.value = event.currentTarget
    selected.value = piece
}

const close = () => {
    selected.value = null
    opener.value?.focus()
}
</script>

<template>
    <div class="gallery">
        <ul class="grid">
            <li v-for="(piece, index) in pieces" :key="piece.src" v-reveal="revealDelay(index)">
                <button type="button" class="thumb" :aria-label="`Enlarge: ${piece.alt}`"
                    @click="open(piece, $event)">
                    <img :src="piece.src" :alt="piece.alt" loading="lazy">
                </button>
            </li>
        </ul>

        <LightBox :piece="selected" @close="close" />
    </div>
</template>

<style scoped>
.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 1rem;
}

.thumb {
    display: block;
    width: 100%;
    padding: .55rem;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    background: var(--surface);
    cursor: zoom-in;
    transition: border-color 160ms ease, transform 160ms ease;
}

.thumb:hover {
    border-color: var(--accent);
    transform: translateY(-2px);
}

.thumb img {
    width: 100%;
    height: 180px;
    object-fit: contain;
}

@media (min-width: 720px) {
    .grid {
        grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
    }

    .thumb img {
        height: 210px;
    }
}
</style>
