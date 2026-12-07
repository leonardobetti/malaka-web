import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const devAgentation = {
  name: 'dev-agentation',
  hooks: {
    'astro:config:setup'({ command, injectScript }) {
      if (command !== 'dev') return;
      injectScript(
        'page',
        `
        import { createElement } from 'react';
        import { createRoot } from 'react-dom/client';
        import { Agentation } from 'agentation';

        if (!document.getElementById('agentation-root')) {
          const el = document.createElement('div');
          el.id = 'agentation-root';
          document.body.appendChild(el);
          createRoot(el).render(createElement(Agentation));
        }
        `,
      );
    },
  },
};

export default defineConfig({
  output: 'static',
  site: 'https://leonardobetti.github.io',
  base: '/malaka',
  integrations: [devAgentation],
  build: {
    inlineStylesheets: 'always',
  },
  devToolbar: {
    enabled: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
