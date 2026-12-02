import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';
import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';

// Astro config runs before Vite loads .env; Node loads it without replacing host variables.
if (existsSync('.env')) loadEnvFile('.env');

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'http://localhost:3000',
  output: 'static',
  adapter: node({ mode: 'middleware' }),
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
  server: { port: 3000, host: '127.0.0.1' },
  devToolbar: { enabled: false },
  security: { allowedDomains: [{ hostname: new URL(process.env.PUBLIC_SITE_URL || 'http://localhost:3000').hostname }, { hostname: 'localhost' }, { hostname: '127.0.0.1' }] },
  trailingSlash: 'never',
  build: { inlineStylesheets: 'never' },
});
