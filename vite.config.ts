import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import eslintPlugin from '@nabla/vite-plugin-eslint';
import pluginSvg from 'vite-plugin-react-svg';
import htmlTemplate from 'vite-plugin-html-template';
import reactCssModule from 'vite-plugin-react-css-modules';
import checker from 'vite-plugin-checker';
import fonts from 'vite-plugin-fonts';
import path, { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import { name, version } from './package.json';

const generateScopedName = '[name]__[local]___[hash:base64:5]';
//process.env = { ...process.env, ...loadEnv(mode, process.cwd()) };

//const __dirname = dirname(fileURLToPath(import.meta.url));
// https://vitejs.dev/config/
export default defineConfig({
  css: {
    modules: {
      localsConvention: 'camelCase',
      generateScopedName,
      scopeBehaviour: 'local',
    },
    preprocessorOptions: {
      scss: {
        sassOptions: { quietDeps: true },
        //includePaths: [path.resolve(__dirname, 'node_modules')],
        //additionalData: `@import "@mdb5-design-system/dist/scss/mdb.pro.scss"; as animations; `,
      },
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, './index.html'),
        // nested: path.resolve(__dirname, 'nested/index.html')
      },
    },
    minify: true,
  },
  optimizeDeps: {
    include: ['firebase/app', 'firebase/firestore'],
    exclude: ['@fortawesome/fontawesome-free'],
  },
  plugins: [
    react(),
    //pluginSvg(),
    checker({ typescript: true }),
    eslintPlugin({ eslintOptions: { cache: false, fix: true } }),
    reactCssModule({
      generateScopedName,
      filetypes: {
        '.scss': {
          syntax: 'postcss-scss',
        },
      },
    }),
    fonts({
      google: {
        families: [
          {
            name: 'Roboto',
            styles: 'wght@400;700',
            defer: true,
          },
        ],
      },
    }),
  ],
  server: {
    port: 4000,
    open: true,
    // strictPort: true,
    host: '0.0.0.0',
  },
  assetsInclude: ['json'],
  resolve: {
    alias: [
      { find: '@', replacement: path.resolve(__dirname, './src') },
      // {
      //   // this is required for the SCSS modules^~(.*)$
      //   find: /~(.+)/,
      //   replacement: path.resolve(__dirname, './.yarn/cache'),
      // },
      // {
      //   find: /~(.+)/,
      //   replacement: path.resolve(__dirname, '/$1'),
      // },
    ],
  },
});
