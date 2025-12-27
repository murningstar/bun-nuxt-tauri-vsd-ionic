<template>
    <div>page1/page1-nested</div>
    <button
        @click="() => $router.push('/page1/page1-nested/page1-nested-file')"
    >
        to `/page1/page1-nested/page1-nested-file`
    </button>
</template>

<script setup lang="ts"></script>

<style scoped></style>
