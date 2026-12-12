import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://portfolio-one-olive-b0kpafeagv.vercel.app',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
});
