import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repositoryBase = '/mehre-fashion-magazine/'

export default defineConfig(() => {
  const base = process.env.GITHUB_PAGES === 'true' ? repositoryBase : '/'

  return {
    base,
    plugins: [
      react(),
      {
        name: 'mehre-base-href',
        transformIndexHtml(html) {
          return html.replaceAll('%BASE_HREF%', base)
        },
      },
    ],
    build: {
      target: 'es2020',
      cssCodeSplit: true,
    },
  }
})
