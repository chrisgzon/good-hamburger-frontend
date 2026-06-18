import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  // tsconfigPaths tells Vite to read your tsconfig.json aliases automatically!
  plugins: [react(), tsconfigPaths()],
});
