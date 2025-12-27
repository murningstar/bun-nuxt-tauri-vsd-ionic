<template>
    <div>
        <h1>page1</h1>
        <button @click="$router.push('/page1/page1-nested')">
            to `/page1/page-1-nested`
        </button>
    </div>
</template>

<script setup lang="ts"></script>

<style scoped></style>
