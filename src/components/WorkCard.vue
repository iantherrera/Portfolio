<script setup>
defineProps({
    item: { type: Object, required: true }
})
</script>

<template>
    <article :id="item.id" class="panel card" tabindex="-1">
        <header>
            <p class="org">{{ item.org }}</p>
            <!-- h2: these cards sit directly under the page's h1, with no
                 section heading between, so h3 would skip a level -->
            <h2 class="title">{{ item.title }}</h2>
        </header>

        <dl class="body">
            <div>
                <dt>Problem</dt>
                <dd>{{ item.problem }}</dd>
            </div>
            <div>
                <dt>Approach</dt>
                <dd>{{ item.approach }}</dd>
            </div>
            <div>
                <dt>Result</dt>
                <dd class="result">{{ item.result }}</dd>
            </div>
        </dl>

        <ul class="chip-row">
            <li v-for="tech in item.stack" :key="tech" class="chip">{{ tech }}</li>
        </ul>
    </article>
</template>

<style scoped>
.card {
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
    padding: 1.4rem;
}

.card:focus {
    outline: none;
}

.org {
    font-family: var(--font-mono);
    font-size: .72rem;
    letter-spacing: .16em;
    text-transform: uppercase;
    color: var(--text-faint);
}

.title {
    margin-top: .3rem;
    font-size: 1.3rem;
}

.body {
    display: grid;
    gap: .85rem;
}

dt {
    font-family: var(--font-mono);
    font-size: .7rem;
    font-weight: 500;
    letter-spacing: .16em;
    text-transform: uppercase;
    color: var(--accent);
}

dd {
    margin: .2rem 0 0;
    color: var(--text-dim);
    font-size: .95rem;
}

.result {
    color: var(--text);
}
</style>
