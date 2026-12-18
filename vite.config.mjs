import { defineConfig } from 'vite';

export default defineConfig({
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
