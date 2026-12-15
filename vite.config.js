import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-k3s1/
export default defineConfig({
  base: '/joye-k3s1/',
  server: {
    port: 5178,
    open: false
  },
  preview: {
    port: 4178
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
