import path from 'path';
import fs from 'fs';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3001,
        host: '0.0.0.0',
      },
      plugins: [
        react(),
        // Serve files from dist/ folder as static assets (for logo, etc.)
        {
          name: 'serve-dist-static',
          configureServer(server) {
            server.middlewares.use((req, res, next) => {
              const distPath = path.resolve(__dirname, 'dist', req.url?.slice(1) || '');
              if (req.url && req.url !== '/' && fs.existsSync(distPath) && fs.statSync(distPath).isFile()) {
                res.setHeader('Cache-Control', 'public, max-age=31536000');
                fs.createReadStream(distPath).pipe(res);
              } else {
                next();
              }
            });
          },
        },
      ],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
