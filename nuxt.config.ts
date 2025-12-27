// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'
import defu from 'defu'
import { resolvePath } from 'nuxt/kit'

import type { NuxtConfig } from 'nuxt/config'

const baseConfig: NuxtConfig = {
    compatibilityDate: '2024-11-01',
    telemetry: { enabled: false },
    devtools: { enabled: true },
    css: ['@/app/styles/base.css'],
    devServer: {
        // Enables the development server to be discoverable by other devices when running on iOS physical devices
        // host: process.env.TAURI_DEV_HOST || "localhost",
        // DISABLE VPN IF CAN' CONNECT FROM WIFI
        host: process.env.TAURI_DEV_HOST || '0.0.0.0',
        port: 3000,
    },
    ssr: false,
    vite: {
        resolve: { alias: [{ find: '@', replacement: import.meta.dirname + '/src'}] },

        clearScreen: false, // Better support for Tauri CLI output // Enable environment variables // Additional environment variables can be found at // https://v2.tauri.app/reference/environment-variables/
        envPrefix: ['VITE_', 'TAURI_'],
        server: {
            strictPort: true, // Tauri requires a consistent port
        },
    },
    alias: {
        '@': './src',
    },
}

const apiServerConfigPart: NuxtConfig = {
    serverDir: './server',
    nitro: {
        preset: 'bun',
    },
}

const fsdConfigPart: NuxtConfig = {
    alias: {
        '@': './src',
    },
    /* app */
    dir: {
        layouts: 'app/layouts',
    },

    hooks: {
        'pages:extend'(pages) {
            /* add a route */
            pages.push({
                name: 'root',
                path: '/',
                file: '@/app/entrypoint/app.vue',
            })
        },
    },
    /* pages */
    srcDir: './src',
    /* widgets, features, entities, shared */
    components: {
        dirs: [
            {
                path: '.',
                pattern: '{pages,widgets,features,entities,shared}/**/ui/**/*.vue',
                prefix: 'c',
                pathPrefix: false,
            },
        ],
    },
}

const addonsConfigPart: NuxtConfig = {
    css: ['@/app/styles/tailwind.css'],
    dir: { plugins: '@/app/plugins' },
    plugins: [
        {
            src: '@/app/plugins/client-only/register-framework7-components',
            mode: 'client',
        },
    ],
    modules: ['@nuxt/eslint'],
    vite: {
        plugins: [tailwindcss()],
    },
}

export default defineNuxtConfig(defu(baseConfig, apiServerConfigPart, fsdConfigPart, addonsConfigPart))
