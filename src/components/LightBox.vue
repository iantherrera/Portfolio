<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
    // The piece being shown, or null when the lightbox is closed
    piece: { type: Object, default: null }
})

const emit = defineEmits(['close'])

const closeButton = ref(null)
const dialog = ref(null)

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

// aria-modal tells assistive technology that the rest of the page is
// unavailable. Tab has to agree with that, or a keyboard user walks straight
// out of the dialog into a gallery they cannot see.
const trapTab = (event) => {
    const root = dialog.value
    if (!root) return

    const focusable = [...root.querySelectorAll(FOCUSABLE)]
    if (focusable.length === 0) {
        event.preventDefault()
        return
    }

    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    const active = document.activeElement

    if (!root.contains(active)) {
        event.preventDefault()
        first.focus()
    } else if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
    } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
    }
}

const onKeydown = (event) => {
    if (!props.piece) return

    if (event.key === 'Escape') emit('close')
    else if (event.key === 'Tab') trapTab(event)
}

// The page behind a modal should not scroll. Hiding the scrollbar reclaims
// its width, so the gap is paid back as padding to stop the page lurching.
let restoreOverflow = ''
let restorePadding = ''
let locked = false

const lockScroll = () => {
    if (locked) return
    const scrollbar = window.innerWidth - document.documentElement.clientWidth

    restoreOverflow = document.body.style.overflow
    restorePadding = document.body.style.paddingRight
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    locked = true
}

const unlockScroll = () => {
    if (!locked) return
    document.body.style.overflow = restoreOverflow
    document.body.style.paddingRight = restorePadding
    locked = false
}

// Opening moves focus into the dialog, so the next Tab or Escape lands here
// rather than back in the grid behind it
watch(
    () => props.piece,
    async (piece) => {
        if (!piece) {
            unlockScroll()
            return
        }

        lockScroll()
        await nextTick()
        closeButton.value?.focus()
    },
    // Also covers mounting with a piece already set, which would otherwise
    // open the dialog over a page that is still scrollable
    { immediate: true }
)

onMounted(() => document.addEventListener('keydown', onKeydown))

onBeforeUnmount(() => {
    document.removeEventListener('keydown', onKeydown)
    // Unmounting while open would otherwise leave the page unscrollable
    unlockScroll()
})
</script>

<template>
    <Transition name="lightbox">
        <div v-if="piece" ref="dialog" class="backdrop" role="dialog" aria-modal="true" :aria-label="piece.alt"
            @click.self="emit('close')">
            <button ref="closeButton" type="button" class="close" aria-label="Close image"
                @click="emit('close')">
                &times;
            </button>

            <figure class="frame">
                <img :src="piece.src" :alt="piece.alt">
                <figcaption>{{ piece.alt }}</figcaption>
            </figure>
        </div>
    </Transition>
</template>

<style scoped>
.backdrop {
    position: fixed;
    inset: 0;
    z-index: 50;
    display: grid;
    place-items: center;
    padding: clamp(1rem, 4vw, 3rem);
    background: rgba(4, 8, 16, .92);
}

.close {
    position: absolute;
    top: 1rem;
    right: 1.25rem;
    width: 44px;
    height: 44px;
    border: 1px solid var(--line-strong);
    border-radius: 50%;
    background: var(--surface);
    color: var(--text);
    font-size: 1.6rem;
    line-height: 1;
}

.close:hover {
    border-color: var(--accent);
    color: var(--accent);
}

.frame {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: .9rem;
    max-height: 100%;
}

.frame img {
    max-width: min(100%, 900px);
    max-height: 76vh;
    width: auto;
    object-fit: contain;
    border-radius: var(--radius-sm);
}

figcaption {
    color: var(--text-dim);
    font-size: .9rem;
    text-align: center;
}

/* The backdrop fades while the image itself comes up from slightly small, so
   opening reads as the picture arriving rather than the screen dimming */
.lightbox-enter-active {
    transition: opacity 240ms var(--ease-out);
}

.lightbox-leave-active {
    transition: opacity 160ms ease-in;
}

.lightbox-enter-from,
.lightbox-leave-to {
    opacity: 0;
}

.lightbox-enter-active .frame {
    transition: transform 280ms var(--ease-out);
}

.lightbox-leave-active .frame {
    transition: transform 160ms ease-in;
}

.lightbox-enter-from .frame {
    transform: scale(.93);
}

.lightbox-leave-to .frame {
    transform: scale(.97);
}
</style>
