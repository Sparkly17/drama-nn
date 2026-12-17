import { copyFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { defineConfig } from 'vite';

const pages = [
  'afisha',
  'spectacles/na-dne',
  'spectacles/dachniki',
  'spectacles/dachniki/tickets',
  'spectacles/dachniki/tickets/checkout',
  'spectacles/dachniki/tickets/sbp',
  'spectacles/dachniki/tickets/success',
];

function staticRoutes() {
  let output;
  return {
    name: 'static-routes',
    apply: 'build',
    configResolved(config) {
      output = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const index = resolve(output, 'index.html');
      const files = ['404.html', ...pages.map((page) => page + '/index.html')];
      await Promise.all(files.map(async (file) => {
        const destination = resolve(output, file);
        await mkdir(dirname(destination), { recursive: true });
        await copyFile(index, destination);
      }));
    },
  };
}

export default defineConfig(({ command, isPreview }) => {
  const pagesPath = process.env.CI_PAGES_URL ? new URL(process.env.CI_PAGES_URL).pathname : '/drama-nn/';
  return {
    base: command === 'build' || isPreview ? pagesPath.replace(/\/?$/, '/') : '/',
    plugins: [staticRoutes()],
  };
});
