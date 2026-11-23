import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@components': '/src/components',
      '@locales': '/src/locales',
      '@pages': '/src/pages',
      '@utils': '/src/utils',
      '@': '/src',
    },
  },
});
