import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'vendor-react', test: /node_modules[\\/]react/ },
            { name: 'vendor-icons', test: /node_modules[\\/]lucide-react/ },
            { name: 'data-ds', test: /src[\\/]data[\\/]ds[\\/]/ },
            { name: 'data-patterns', test: /src[\\/]data[\\/]patterns[\\/]/ },
            { name: 'data-deepdives', test: /src[\\/]data[\\/]deepDives[\\/]/ },
          ],
        },
      },
    },
  },
});
