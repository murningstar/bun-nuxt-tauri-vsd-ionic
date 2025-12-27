<template>
    <template v-if="true">
        <h1>app.vue</h1>
        <div>
            <c-card-wrapper />
            <button @click="onClick">to page1</button>
            <!-- <NuxtRouteAnnouncer /> -->
            <!-- <NuxtWelcome /> -->

            <!-- <button @click="detect">Redetect Platform</button> -->
            <!-- <pre>{{ temp }}</pre> -->

            <!-- <pre>{{ JSON.stringify(platformViewData, null, 4).trim() }}</pre> -->
        </div>
    </template>
</template>

<script setup lang="ts">
    // import { keysOf } from '@/shared/lib/native/data-structures'
    // import { PlatformDetection } from '@ephox/sand'

    // const platformData = PlatformDetection.detect()
    // const platformViewData = computed(() =>
    //     keysOf(platformData).map(propGroupName => {
    //         const singleGroup = platformData[propGroupName]

    //         keysOf(singleGroup).map(prop =>
    //             typeof singleGroup[prop] === 'function' ? singleGroup[prop]() : singleGroup[prop]
    //         )
    //     })
    // )

    const router = useRouter()

    const onClick = () => router.push('/page1')

    const opened = ref(true)
</script>

<style scoped>
    pre {
        overflow-wrap: break-word;
        white-space: pre;
    }
</style>
