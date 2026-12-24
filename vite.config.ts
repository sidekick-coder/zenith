import path from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

let allowedHosts = [
    'localhost',
]

if (process.env.VITEST_ALLOWED_HOSTS) {
    allowedHosts = allowedHosts.concat(
        process.env.VITEST_ALLOWED_HOSTS.split(',').map(h => h.trim())
    )
}

export default defineConfig(() => {
    const external = [
        'vue',
        /^vue\//,

        'vue-router',
        /^vue-router\//,

        'vee-validate',
        /^vee-validate\//,
    ]

    return {
        clearScreen: false,
        root: import.meta.dirname,
        optimizeDeps: { exclude: ['vue', '@sidekick-coder/zenith-kit'], },
        plugins: [
            vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('html-template'), } } }),
            tailwindcss(),
        ],
        define: {
            // This shims the process.env object so it doesn't throw a reference error
            'process.env': {
                //
                NODE_ENV: JSON.stringify(process.env.NODE_ENV || 'development'),
            }
        },
        publicDir: path.resolve(import.meta.dirname, 'src/client/public'),
        server: {
            allowedHosts,
            fs: { strict: false, },
            watch: {
                ignored: [
                    '**/dist',
                    '**/test-results',
                    '**/tests',
                    '**/data',
                    '**/src/shared',
                    '**/src/server',
                    '**/.env', // Ignores .env files in the root and subdirectories
                    '**/.env.*', // Ignores all .env-related files (e.g., .env.local, .env.development)
                    '**/vite.config.*', // Ignores Vite config files
                    '**/*.{test,spec}.{ts,js}', // Ignores test files
                ]
            },
        },
        build: {
            minify: process.env.NO_MINIFY === 'true' ? false : undefined,
            rolldownOptions: { external }
        },
        resolve: {
            dedupe: ['vue', 'vue-router', 'vee-validate', 'reka-ui'],
            alias: [
                {
                    find: /^vue$/,
                    replacement: path.resolve(import.meta.dirname, 'node_modules/vue/dist/vue.runtime.esm-bundler.js'),
                }
            ]
            // alias: {
            // vue: path.resolve(import.meta.dirname, 'node_modules/vue/dist/vue.runtime.esm-bundler.js'),
            // 'vue/server-renderer': path.resolve(import.meta.dirname, 'node_modules/vue/server-renderer/index.mjs'),
            // 'reka-ui': path.resolve(import.meta.dirname, 'node_modules/reka-ui/dist/index.js'),
            // 'vee-validate': path.resolve(import.meta.dirname, 'node_modules/vee-validate/dist/vee-validate.mjs'),
            // },
        }

    }
})
