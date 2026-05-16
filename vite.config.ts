import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@shared': resolve(__dirname, 'src/shared'),
      '@shared/ui': resolve(__dirname, 'src/shared/components/ui'),
      '@shared/components': resolve(__dirname, 'src/shared/components'),
      '@shared/hooks': resolve(__dirname, 'src/shared/hooks'),
      '@shared/utils': resolve(__dirname, 'src/shared/utils'),
      '@shared/assets': resolve(__dirname, 'src/shared/assets'),
      '@modules': resolve(__dirname, 'src/modules'),
    },
  },
})
