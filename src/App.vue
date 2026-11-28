<script setup>
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
    <a class="skip-link" href="#main">Skip to content</a>

    <SiteHeader />

    <main id="main" tabindex="-1">
        <RouterView v-slot="{ Component }">
            <Transition name="fade" mode="out-in">
                <component :is="Component" />
            </Transition>
        </RouterView>
    </main>

    <SiteFooter />
</template>

<style scoped>
main {
    /* The header is sticky, so the landing section needs to clear it */
    min-height: 60vh;
}

main:focus {
    outline: none;
}
</style>
