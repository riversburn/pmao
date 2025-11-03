import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5500,
    proxy: {
      '/api': {
        target: 'http://localhost:3500',
        changeOrigin: true
      }
    }
  }
});
