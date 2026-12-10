import { copyFile } from 'node:fs/promises';

const aliases = {
  'logweave-architecture.svg': 'images/logweave-architecture.svg',
  'lily-nest-architecture.svg': 'images/lily-nest-architecture.svg',
  'favicon.svg': 'favicon.svg',
  'portrait-transparent-288.webp': 'images/lyxii-v2/portrait-transparent-288.webp',
  'portrait-transparent-384.webp': 'images/lyxii-v2/portrait-transparent-384.webp',
  'portrait-transparent-576.webp': 'images/lyxii-v2/portrait-transparent-576.webp',
  'portrait-transparent-736.webp': 'images/lyxii-v2/portrait-transparent-736.webp',
};

export default function imageAliases() {
  return {
    name: 'image-aliases',
    hooks: {
      async 'astro:build:done'({ dir }) {
        await Promise.all(Object.entries(aliases).map(([filename, path]) => copyFile(
          new URL('../src/assets/site/' + filename, import.meta.url),
          new URL(path, dir),
        )));
      },
    },
  };
}
