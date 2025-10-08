import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  // console.log('command:', command, 'mode:', mode);

  return {
    mode,
    publicDir: mode === 'development' ? './public-dev' : './public',
    plugins: [
      react(),
      vanillaExtractPlugin(),
    ],
    server: {
      host: true, // 0.0.0.0
      port: 3002,
      open: true,
    },
  };
});
