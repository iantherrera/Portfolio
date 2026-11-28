<script setup>
import GalleryGrid from '../components/GalleryGrid.vue'
import { useContent } from '../composables/useContent.js'

const { gallery } = useContent()
</script>

<template>
    <section class="section" aria-labelledby="design-title">
        <div class="shell">
            <span class="eyebrow">Before the code</span>
            <h2 id="design-title" class="section-title">Design &amp; illustration</h2>
            <p class="section-lead">
                I trained in Art Studio at the University of Louisville with a focus in graphic design and
                illustration, and freelanced through the years that followed. Event posters, print
                advertising, logos and apparel, mostly 2015 to 2018. Select any piece to enlarge it.
            </p>

            <div class="grid-wrap">
                <GalleryGrid :pieces="gallery" />
            </div>
        </div>
    </section>
</template>

<style scoped>
.grid-wrap {
    margin-top: 1.75rem;
}
</style>
