import { cpSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const copyPortfolioImages = () => ({
  name: 'copy-portfolio-images',
  closeBundle() {
    cpSync(resolve('images'), resolve('dist/images'), { recursive: true });
  }
});

export default defineConfig({
  plugins: [copyPortfolioImages()],
  build: {
    rollupOptions: {
      input: {
        index: 'index.html',
        services: 'services.html',
        portfolio: 'portfolio.html',
        projects: 'projects.html',
        studio: 'studio.html',
        contact: 'contact.html',
        admin: 'admin.html'
      }
    }
  }
});
