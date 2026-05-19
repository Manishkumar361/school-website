import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import Sitemap from 'vite-plugin-sitemap';
import viteCompression from 'vite-plugin-compression';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [
      react(), 
      tailwindcss(),
      Sitemap({
        hostname: 'https://rajeshwarihighschool.in',
        dynamicRoutes: ['/#about', '/#academics', '/#admissions', '/#faculty', '/#facilities', '/#gallery', '/#contact'],
      }),
      viteCompression({
        algorithm: 'brotliCompress',
        ext: '.br'
      }),
      viteCompression({
        algorithm: 'gzip',
        ext: '.gz'
      })
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-helmet-async', 'motion/react'],
            icons: ['lucide-react']
          }
        }
      },
      chunkSizeWarningLimit: 1000
    },
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
