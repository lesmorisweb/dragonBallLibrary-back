import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    target: 'node20',
    outDir: 'dist',
    lib: {
      entry: {
        server: resolve(__dirname, 'src/index.ts'),
        seed: resolve(__dirname, 'scripts/seed.ts'),
      },
      formats: ['cjs'],
    },
    rollupOptions: {
      external: ['express', 'cors', 'dotenv', 'sequelize', 'sqlite3', 'axios'],
      output: {
        entryFileNames: '[name].js',
      },
    },
    emptyOutDir: true,
  },
  ssr: {
    external: ['express', 'cors', 'dotenv', 'sequelize', 'sqlite3', 'axios'],
  },
});
