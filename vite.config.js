import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('framer-motion')) return 'vendor-motion';
          if (id.includes('react-icons')) return 'vendor-icons';
          if (id.includes('@emailjs')) return 'vendor-emailjs';
          if (id.includes('react-router') || id.includes('react-dom') || id.includes('react/')) {
            return 'vendor-react';
          }
        },
      },
    },
  },
  preview: {
    port: 4173,
    strictPort: true,
  },
});
