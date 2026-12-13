import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const isEnabled = (value) => ['true', '1', 'yes', 'on'].includes(String(value ?? '').trim().toLowerCase());

export default defineConfig(({ mode }) => {
  const fileEnv = loadEnv(mode, process.cwd(), '');
  const constructionFlag = process.env.under_construction
    ?? fileEnv.under_construction
    ?? process.env.VITE_UNDER_CONSTRUCTION
    ?? fileEnv.VITE_UNDER_CONSTRUCTION;

  return {
    plugins: [react()],
    define: {
      // Static sites have no runtime server, so expose only this boolean at build time.
      'import.meta.env.VITE_UNDER_CONSTRUCTION': JSON.stringify(isEnabled(constructionFlag)),
    },
    server: { host: '0.0.0.0' },
  };
});
