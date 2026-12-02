import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'http://localhost:3000',
  output: 'static',
  adapter: node({ mode: 'middleware' }),
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
  server: { port: 3000, host: '127.0.0.1' },
  devToolbar: { enabled: false },
  trailingSlash: 'never',
  build: { inlineStylesheets: 'never' },
});
