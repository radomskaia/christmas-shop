
import postcssImport from 'postcss-import';
import postcssNested from 'postcss-nested';
import {dirname, resolve} from 'path'
import {fileURLToPath} from 'url'
import {defineConfig} from 'vite'

const __dirname = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
    // base: '/radomskaia-JSFE2024Q4/christmas-shop',
    base: '/',
    build: {
        sourcemap: true,
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                nested: resolve(__dirname, 'gifts/index.html'),
            },
        },
        cssCodeSplit: false,
    },
    css: {
        postcss: {
            plugins: [postcssImport(), postcssNested()],
        },
    },
})

