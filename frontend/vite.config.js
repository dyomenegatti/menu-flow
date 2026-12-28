import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  test: {
    globals: true,
    environment: 'jsdom',
    server: {
      deps: {
        // permite montar componentes do Vuetify nos testes (ele importa arquivos .css)
        inline: ['vuetify'],
      },
    },
  },
})
