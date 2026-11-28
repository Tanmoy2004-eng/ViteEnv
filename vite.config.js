import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';
export default defineConfig(({ mode }) => ({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 5173 },
  build: { target: 'es2020', minify: 'esbuild', cssMinify: true, sourcemap: mode !== 'production', assetsInlineLimit: 0, assetsDir: 'assets' }
}));
