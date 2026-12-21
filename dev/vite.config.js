import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: ['index.html', 'leanpub/index.html', 'biztech/index.html', 'for-fun/index.html', 'vending.html'],
    },
  },
})
