import {defineConfig} from 'astro/config'
export default defineConfig({
  build:{assets:'rk/build',inlineStylesheets:'always'},
  vite:{build:{rollupOptions:{output:{entryFileNames:'rk/build/home.js'}}}}
})
