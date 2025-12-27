<template>
    <h1>Layout default</h1>

    <NuxtLink to="/" style="border: double blue 3px">to root</NuxtLink>

    <div>Default layout slot:</div>
    <div style="background-color: yellow">
        <slot />
    </div>
</template>

<script setup lang="ts"></script>

<style scoped></style>
