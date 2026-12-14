import type {Metadata} from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Atletica Avis Sansepolcro',
  description: 'Sito ufficiale dell’Atletica Avis Sansepolcro ASD.',
}

export default function RootLayout({children}: LayoutProps<'/'>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  )
}
