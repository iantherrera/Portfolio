<script setup>
import GalleryGrid from '../components/GalleryGrid.vue'
import { useContent } from '../composables/useContent.js'

const { gallery } = useContent()
</script>

<template>
    <section class="section" aria-labelledby="design-title">
        <div class="shell">
            <span v-reveal class="eyebrow">Before the code</span>
            <h2 v-reveal="60" id="design-title" class="section-title">Design &amp; illustration</h2>
            <p v-reveal="120" class="section-lead">
                I freelanced in graphic design and illustration for years, after formal training in Art
                Studio at the University of Louisville. Event posters, print advertising, logos and
                apparel, mostly 2015 to 2018. Select any piece to enlarge it.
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
