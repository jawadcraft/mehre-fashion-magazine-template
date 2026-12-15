import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The publication is served from the custom domain root: https://mehre.jawadiftikhar.com/
const base = '/'

export default defineConfig({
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
})
