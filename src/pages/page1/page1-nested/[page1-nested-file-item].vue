<template>
    <div>
        <h1>_page1-nested-file-item</h1>
        <pre>{{ route.params }}</pre>

        <br />

        <CSomeFeature />
        <CSomeUiComponent />
    </div>
</template>

<script setup lang="ts">
const route = useRoute();
</script>

<style scoped></style>
