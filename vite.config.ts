import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { PAGES, SITE_URL } from './src/pageMeta.ts'

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AHP IT Navigator',
  applicationCategory: 'SecurityApplication',
  url: SITE_URL,
  publisher: { '@type': 'Organization', name: 'Al Hilal Projects', url: 'https://alhilalprojects.com/' },
}

// Writes one HTML file per page (own title, description, social tags) plus a 404.html,
// so unknown URLs can return a real 404 instead of the app shell.
function staticPages(): Plugin {
  const marker = '<!--page-head-->'
  return {
    name: 'static-pages',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve(import.meta.dirname, 'dist')
      const shell = readFileSync(path.join(dist, 'index.html'), 'utf8')
      if (!shell.includes(marker)) throw new Error(`index.html is missing ${marker}`)

      for (const page of PAGES) {
        const url = page.path === null ? null : SITE_URL + page.path
        const head = [
          `<title>${page.title}</title>`,
          `<meta name="description" content="${page.description}" />`,
          url ? `<link rel="canonical" href="${url}" />` : '<meta name="robots" content="noindex" />',
          '<meta property="og:type" content="website" />',
          '<meta property="og:site_name" content="AHP IT Navigator" />',
          `<meta property="og:title" content="${page.title}" />`,
          `<meta property="og:description" content="${page.description}" />`,
          url ? `<meta property="og:url" content="${url}" />` : '',
          `<meta property="og:image" content="${SITE_URL}/og-image.png" />`,
          '<meta property="og:image:width" content="1200" />',
          '<meta property="og:image:height" content="630" />',
          '<meta name="twitter:card" content="summary_large_image" />',
          page.path === '/' ? `<script type="application/ld+json">${JSON.stringify(STRUCTURED_DATA)}</script>` : '',
        ]
        writeFileSync(path.join(dist, page.file), shell.replace(marker, head.filter(Boolean).join('\n    ')))
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticPages()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
})
