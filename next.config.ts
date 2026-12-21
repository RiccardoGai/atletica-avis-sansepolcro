import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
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
