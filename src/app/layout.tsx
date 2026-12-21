import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

// Fonts hosted on the site (SIL OFL licence, files in src/fonts): no Google Fonts calls from the browser.
const bebas = localFont({
  src: '../fonts/bebas-neue-latin-400-normal.woff2',
  weight: '400',
  variable: '--font-bebas',
  display: 'swap',
})
const poppins = localFont({
  src: [
    { path: '../fonts/poppins-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/poppins-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/poppins-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.atleticaavissansepolcro.it'),
  title: { default: 'Atletica Avis Sansepolcro', template: '%s · Atletica Avis Sansepolcro' },
  description:
    'Società sportiva dilettantistica di atletica leggera a Sansepolcro: notizie, gare, Gran Prix sociale e tesserati.',
}

export const viewport: Viewport = {
  themeColor: '#004dbf',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="it" className={`${bebas.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  )
}
