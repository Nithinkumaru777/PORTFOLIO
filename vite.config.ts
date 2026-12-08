import { defineConfig, type Plugin } from 'vite';
import { readFile } from 'node:fs/promises';
import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHighlighter, createCssVariablesTheme, type Highlighter } from 'shiki';

/**
 * Build-time syntax highlighting adapted from Motion Index.
 * `import html from './file.ts?shiki'` returns highlighted HTML using CSS variables (`--sk-*`).
 */
function shikiPlugin(): Plugin {
  let hl: Promise<Highlighter> | undefined;
  const theme = createCssVariablesTheme({ name: 'mi', variablePrefix: '--sk-', fontStyle: true });
  const langOf = (f: string) =>
    f.endsWith('.html') ? 'html' : f.endsWith('.css') ? 'css' : f.endsWith('.tsx') ? 'tsx' : 'typescript';
  return {
    name: 'mi-shiki',
    enforce: 'pre',
    async resolveId(source, importer) {
      if (!source.endsWith('?shiki')) return;
      const r = await this.resolve(source.slice(0, -'?shiki'.length), importer, { skipSelf: true });
      return r && '\0shiki:' + r.id + '.js';
    },
    async load(id) {
      if (!id.startsWith('\0shiki:')) return;
      const file = id.slice('\0shiki:'.length, -'.js'.length);
      this.addWatchFile(file);
      const code = await readFile(file, 'utf8');
      hl ??= createHighlighter({ themes: [theme], langs: ['html', 'css', 'typescript', 'tsx'] });
      const html = (await hl).codeToHtml(code, { lang: langOf(file), theme: 'mi' });
      return `export default ${JSON.stringify(html)};`;
    },
  };
}

function collectInputs(): Record<string, string> {
  const root = import.meta.dirname;
  const inputs: Record<string, string> = {
    main: resolve(root, 'index.html'),
  };
  const nowHtml = resolve(root, 'now/index.html');
  if (existsSync(nowHtml)) inputs['now'] = nowHtml;
  const playHtml = resolve(root, 'play/index.html');
  if (existsSync(playHtml)) inputs['play'] = playHtml;
  const uniHtml = resolve(root, 'universe/index.html');
  if (existsSync(uniHtml)) inputs['universe'] = uniHtml;
  const progHtml = resolve(root, 'progression/index.html');
  if (existsSync(progHtml)) inputs['progression'] = progHtml;
  const notFoundHtml = resolve(root, '404.html');
  if (existsSync(notFoundHtml)) inputs['404'] = notFoundHtml;

  const workDir = resolve(root, 'work');
  if (existsSync(workDir)) {
    for (const slug of readdirSync(workDir)) {
      const p = resolve(workDir, slug, 'index.html');
      if (existsSync(p)) inputs[`work-${slug}`] = p;
    }
  }
  return inputs;
}

export default defineConfig({
  // VITE_BASE can be set to '/portfolio/' for GitHub Pages project sites, or './' / '/' for root deploys.
  base: process.env.VITE_BASE ?? './',
  plugins: [shikiPlugin()],
  build: {
    outDir: 'dist',
    target: 'es2022',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      input: collectInputs(),
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'vendor-three';
          if (id.includes('node_modules/gsap')) return 'vendor-gsap';
          if (id.includes('node_modules/lenis')) return 'vendor-lenis';
          if (id.startsWith('\0shiki:')) return 'source-shiki';
        },
      },
    },
  },
  server: { port: 5173 },
});
