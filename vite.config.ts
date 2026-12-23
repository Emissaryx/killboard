import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  // The canonical router mounts the application at /killboard. Pages keeps
  // its root route working through the matching public/_redirects rules.
  base: command === 'build' ? '/killboard/' : '/',
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [react()],
  server: {
    port: 3000,
  },
  build: {
    outDir: './build',
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
}));
