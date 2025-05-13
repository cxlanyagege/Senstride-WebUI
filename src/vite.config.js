import { fileURLToPath, URL } from 'node:url';
  import { defineConfig } from 'vite';
  import vue from '@vitejs/plugin-vue';
  import vueDevTools from 'vite-plugin-vue-devtools';
  export default defineConfig({
    plugins: [vue(), vueDevTools()],
    base: '/',
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      port: 5173,
      proxy: {
        '/auth/google': {
          target: 'http://localhost:3000',
          changeOrigin: true,
          secure: false,
        },
      },
      historyApiFallback: {
        rewrites: [
          { from: /\/auth\/callback/, to: '/index.html' }
        ]
      },
    },
  });