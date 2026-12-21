import type { NextConfig } from 'next'

import legacyArticles from './src/lib/legacy-articles.json'
import { siteUrl } from './src/lib/seo'

// Drupal published both clean URLs and URLs containing index.php.
const legacyPaths: Record<string, string> = {
  'running/chi-siamo': '/#societa',
  'running/la-societa': '/#societa',
  'node/20': '/#societa',
  'running/contatti': '/#iscriviti',
  'node/19': '/#iscriviti',
  'running/modalita-di-iscrizione-allatletica-avis-sansepolcro-primo-tesseramento-eo-rinnovo': '/tesseramento',
  'node/371': '/tesseramento',
  'running/settore-giovanile-1': '/settore-giovanile',
  'running/servizi-atleti': '/tesserati',
  'running/elenco-tesserati-fidal': '/tesserati',
  'node/22': '/tesserati',
  'node/1295': '/tesserati',
  ...Object.fromEntries(Object.entries(legacyArticles).map(([id, slug]) => ['node/' + id, '/notizie/' + slug])),
}

const nextConfig: NextConfig = {
  async redirects() {
    return ['/run', '/run/index.php'].flatMap((prefix) => [
      { source: prefix, destination: '/', permanent: true },
      ...Object.entries(legacyPaths).map(([path, destination]) => ({
        source: prefix + '/' + path,
        destination,
        permanent: true,
      })),
    ])
  },
  async headers() {
    const noindex = [{ key: 'X-Robots-Tag', value: 'noindex' }]
    if (process.env.VERCEL_ENV === 'preview') return [{ source: '/:path*', headers: noindex }]

    // Next.js treats the host condition as a regular expression.
    const publicHost = new URL(siteUrl).hostname.replaceAll('.', '\\.')
    return [
      { source: '/:path*', missing: [{ type: 'host', value: publicHost }], headers: noindex },
      { source: '/studio/:path*', headers: noindex },
    ]
  },
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
    // Logos uploaded to Sanity can be SVG (FIDAL, CONI).
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
  },
  // Tailwind CSS v4 with Turbopack (see src/app/globals.css).
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
}

export default nextConfig
