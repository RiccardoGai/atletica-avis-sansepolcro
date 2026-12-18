import type {Metadata} from 'next'
import localFont from 'next/font/local'
import './globals.css'

// Font ospitati sul sito (licenza SIL OFL, file in src/fonts): nessuna chiamata a Google Fonts dal browser.
const display = localFont({
  src: '../fonts/bebas-neue-latin-400-normal.woff2',
  weight: '400',
  variable: '--font-bebas',
  display: 'swap',
})
const testo = localFont({
  src: [
    {path: '../fonts/poppins-latin-400-normal.woff2', weight: '400', style: 'normal'},
    {path: '../fonts/poppins-latin-500-normal.woff2', weight: '500', style: 'normal'},
    {path: '../fonts/poppins-latin-600-normal.woff2', weight: '600', style: 'normal'},
  ],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.atleticaavissansepolcro.it'),
  title: {default: 'Atletica Avis Sansepolcro', template: '%s · Atletica Avis Sansepolcro'},
  description: 'Società sportiva dilettantistica di atletica leggera a Sansepolcro: notizie, gare, Gran Prix sociale e tesserati.',
}

export default function RootLayout({children}: LayoutProps<'/'>) {
  return (
    <html lang="it" className={`${display.variable} ${testo.variable}`}>
      <body>{children}</body>
    </html>
  )
}
