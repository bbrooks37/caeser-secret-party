// vite.config.ts
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite'; // <-- Import the v4 plugin

export default defineConfig({
  plugins: [
    tailwindcss(), // <-- Register the plugin here
  ],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
  },
});