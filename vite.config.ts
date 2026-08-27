import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const MODE_TO_ENV: Record<string, string> = {
  development: 'dev',
  production: 'prod',
  dev: 'dev',
  qa: 'qa',
  uat: 'uat',
  prod: 'prod',
};

export default defineConfig(({ mode }) => {
  const envName = MODE_TO_ENV[mode] ?? 'dev';

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:8000',
          changeOrigin: true,
        },
      },
    },
    resolve: {
      alias: [
        {
          find: '@/environments',
          replacement: path.resolve(__dirname, `src/environments/environment-${envName}.ts`),
        },
        {
          find: '@',
          replacement: path.resolve(__dirname, 'src'),
        },
      ],
    },
  };
});
