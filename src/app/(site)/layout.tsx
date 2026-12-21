import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { qSettings, type SiteSettings } from '@/lib/queries'
import { fetchSanity } from '@/lib/sanity'

export default async function SiteLayout({ children }: LayoutProps<'/'>) {
  const [settings] = await Promise.all([fetchSanity<SiteSettings | null>(qSettings, {}, null)])
  return (
    <>
      <a
        href="#contenuto"
        className="absolute top-2 -left-[9999px] z-100 rounded-box bg-action px-4 py-2.5 text-white focus:left-2"
      >
        Vai al contenuto
      </a>
      <Header settings={settings} />
      <main id="contenuto">{children}</main>
      <Footer settings={settings} />
    </>
  )
}
